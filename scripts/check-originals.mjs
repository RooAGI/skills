#!/usr/bin/env node
// Finds how-tos in the packs whose original has changed since we read it.
// Compares Git object ids, so it reads no instructions and runs nothing.
// Prints a Markdown list, or nothing if every original is the same.
//
//   node scripts/check-originals.mjs

import { execFile } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const KNOWLEDGE = resolve(dirname(fileURLToPath(import.meta.url)), '../knowledge')
const run = promisify(execFile)
const readJson = (file) => JSON.parse(readFileSync(join(KNOWLEDGE, file), 'utf8'))

/** Every how-to we host: where it is used, and which version of which file or folder we read. */
const howTos = []
const guides = readJson('catalog/skills.json')
const usedIn = new Map()
for (const id of readdirSync(join(KNOWLEDGE, 'skill-packs'))) {
  const pack = readJson(`skill-packs/${id}/source.json`)
  for (const skill of pack.skills) {
    if (skill.guide) {
      usedIn.set(skill.id, pack.name)
      continue
    }
    const [, repo, commit, path] = /^https:\/\/github\.com\/([^/]+\/[^/]+)\/(?:tree|blob)\/([0-9a-f]{40})\/(.+)$/.exec(skill.url) ?? []
    if (!repo) throw new Error(`skill-packs/${id}: ${skill.id} has no link to an exact version`)
    howTos.push({ name: skill.name, pack: pack.name, repo, commit, path: decodeURIComponent(path).replace(/\/$/, '') })
  }
}
for (const guide of guides.skills) {
  const { url, commit } = guides.projects[guide.project]
  howTos.push({ name: guide.name, pack: usedIn.get(guide.id) ?? 'on its own', repo: url.replace('https://github.com/', ''), commit, path: guide.path })
}

const isLicense = (name) => /^(licen[cs]e|copying)([.-].*)?$/i.test(name)

async function check(repo, items) {
  const folder = mkdtempSync(join(tmpdir(), 'originals-'))
  const git = async (...args) =>
    (await run('git', args, { cwd: folder, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }, timeout: 120_000, maxBuffer: 64 * 1024 * 1024 })).stdout
  try {
    await git('init', '-q', '--bare')
    await git('remote', 'add', 'origin', `https://github.com/${repo}.git`)
    await git('config', 'remote.origin.promisor', 'true')
    await git('config', 'remote.origin.partialclonefilter', 'blob:none')
    const commits = [...new Set(items.map((item) => item.commit))]
    await git('fetch', '-q', '--depth', '1', '--no-tags', '--filter=blob:none', 'origin', 'HEAD', ...commits)
    const head = (await git('rev-parse', 'FETCH_HEAD')).trim()
    const idOf = async (commit, path) => (await git('ls-tree', commit, '--', path)).split(/\s/)[2] ?? ''
    const licenses = async (commit) => (await git('ls-tree', commit)).split('\n').filter((line) => isLicense(line.split('\t')[1] ?? '')).join('\n')
    const now = await licenses(head)
    const newLicense = (await Promise.all(commits.map(licenses))).some((then) => then !== now)
    const changed = []
    for (const item of items) {
      const [then, latest] = [await idOf(item.commit, item.path), await idOf(head, item.path)]
      if (!then) throw new Error(`${item.path} is not in the version we link to`)
      if (then !== latest) changed.push({ ...item, head, gone: !latest })
    }
    return { repo, changed, newLicense }
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
}

const byRepo = Map.groupBy(howTos, (item) => item.repo)
const results = []
const failed = []
const queue = [...byRepo.keys()]
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let repo = queue.shift(); repo; repo = queue.shift()) {
      try {
        results.push(await check(repo, byRepo.get(repo)).catch(() => check(repo, byRepo.get(repo))))
      } catch (error) {
        failed.push(repo)
        console.error(`${repo}: ${String(error.message).split('\n').find((line) => /fatal|error|not in/.test(line)) ?? error.message}`)
      }
    }
  })
)
// If many fail at once, GitHub or the network is the problem, not the projects.
if (failed.length > byRepo.size / 4) throw new Error(`Could not read ${failed.length} of ${byRepo.size} projects`)

const changed = results.flatMap((result) => result.changed)
const licenses = results.filter((result) => result.newLicense).map((result) => result.repo)
if (changed.length || licenses.length || failed.length) {
  const link = ({ repo, commit, head, path }) => `[what we read](https://github.com/${repo}/tree/${commit}/${encodeURI(path)}) · [all changes](https://github.com/${repo}/compare/${commit.slice(0, 12)}...${head.slice(0, 12)})`
  const list = (items) => [...Map.groupBy(items, (item) => item.repo)].sort(([a], [b]) => a.localeCompare(b))
    .map(([repo, some]) => `### ${repo}\n\n${some.map((item) => `- [ ] **${item.name}** (${item.pack}): ${link(item)}`).join('\n')}`).join('\n\n')
  const [gone, edited] = [changed.filter((item) => item.gone), changed.filter((item) => !item.gone)]
  console.log(`We host ${howTos.length} how-tos from ${byRepo.size} projects. Our copies stay as they are until someone updates them, so nothing is broken.`)
  if (licenses.length) console.log(`\n## The license file changed: look at these first\n\n${licenses.sort().map((repo) => `- [ ] [${repo}](https://github.com/${repo})`).join('\n')}`)
  if (edited.length) console.log(`\n## The original changed (${edited.length})\n\n${list(edited)}`)
  if (gone.length) console.log(`\n## The original moved or was deleted (${gone.length})\n\n${list(gone)}`)
  if (failed.length) console.log(`\n## Could not be reached\n\n${failed.sort().map((repo) => `- ${repo}`).join('\n')}`)
  console.log(`\n## What to do\n\nRead the new version in full. Update our copy if it is better, then change the commit in the link in \`source.json\` (or in \`catalog/skills.json\` for a guide). If the change doesn't matter, only change the commit. The item then disappears from this list.`)
}
