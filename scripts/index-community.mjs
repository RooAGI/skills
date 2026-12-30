#!/usr/bin/env node
// Lists the skills inside every project in community/projects.json in community/skills.json:
// name, short description and path, never the instructions themselves.
// Reads SKILL.md files through Git without checking anything out or running it.
//
//   node scripts/index-community.mjs           read the projects whose link moved
//   node scripts/index-community.mjs --all     read every project again
//   node scripts/index-community.mjs --check   fail if a project is missing (offline)

import { execFile, execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const INDEX = join(ROOT, 'community/skills.json')
const run = promisify(execFile)
const ENV = { ...process.env, GIT_TERMINAL_PROMPT: '0' }
const MAX_DESCRIPTION = 300
/** Folders whose skills are samples or test data, not something to use. */
const SKIP = /(^|\/)(tests?|__tests__|fixtures?|evals?|node_modules|testdata)\//i

const readJson = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'))
const links = new Map(
  execFileSync('git', ['ls-files', '--stage', 'community'], { cwd: ROOT, encoding: 'utf8' })
    .split('\n')
    .filter((line) => line.startsWith('160000 '))
    .map((line) => [line.split('\t')[1].slice('community/'.length), line.split(' ')[1]])
)
const sources = new Map(Object.values(readJson('sources.json').sources).map((source) => [source.repo, source.commit]))

/** The exact version of each project: its submodule, its pin in sources.json, or its own `commit`. */
const pinned = new Map()
/** For a project where only one folder holds skills to list. */
const folders = new Map()
for (const { repo, commit, folder } of readJson('community/projects.json')) {
  if (folder) folders.set(repo, `${folder}/`)
  const version = links.get(repo) ?? commit ?? sources.get(repo)
  if (!version) throw new Error(`${repo} is in community/projects.json but has no submodule`)
  pinned.set(repo, version)
}
for (const repo of links.keys())
  if (!pinned.has(repo)) throw new Error(`${repo} has a submodule but is not in community/projects.json`)

/** A frontmatter field, on one line or several, without quotes. */
function field(markdown, name) {
  const lines = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---/.exec(markdown)?.[1].split(/\r?\n/) ?? []
  const start = lines.findIndex((line) => line.startsWith(`${name}:`))
  if (start < 0) return ''
  const parts = [lines[start].slice(name.length + 1).trim()]
  if (/^[>|][+-]?\d*$/.test(parts[0])) parts.length = 0
  for (let i = start + 1; i < lines.length && /^(\s|$)/.test(lines[i]); i++) parts.push(lines[i].trim())
  let text = parts.join(' ').replace(/\s+/g, ' ').trim()
  const quote = /^(["'])(.*)\1$/.exec(text)
  if (quote) text = quote[1] === '"' ? quote[2].replace(/\\(["\\])/g, '$1') : quote[2].replaceAll("''", "'")
  return text.trim()
}

const shorten = (text) =>
  text.length <= MAX_DESCRIPTION ? text : `${text.slice(0, MAX_DESCRIPTION).replace(/\s+\S*$/, '')}…`

/** Splits `git cat-file --batch` output into file contents, in the order asked. */
function contents(output) {
  const files = []
  for (let at = 0; at < output.length; ) {
    const end = output.indexOf(10, at)
    const size = Number(output.toString('utf8', at, end).split(' ')[2])
    if (!Number.isInteger(size)) throw new Error('a file could not be read')
    files.push(output.toString('utf8', end + 1, end + 1 + size))
    at = end + 1 + size + 1
  }
  return files
}

async function read(project, commit) {
  const folder = mkdtempSync(join(tmpdir(), 'community-'))
  const git = (...args) => run('git', args, { cwd: folder, env: ENV, timeout: 120_000, maxBuffer: 256 * 1024 * 1024 })
  try {
    await git('init', '-q', '--bare')
    await git('remote', 'add', 'origin', `https://github.com/${project}.git`)
    await git('config', 'remote.origin.promisor', 'true')
    await git('config', 'remote.origin.partialclonefilter', 'blob:none')
    await git('fetch', '-q', '--depth', '1', '--no-tags', '--filter=blob:none', 'origin', commit)
    const { stdout } = await git('ls-tree', '-r', '-z', commit)
    const files = stdout
      .split('\0')
      .map((line) => /^100\d{3} blob ([0-9a-f]{40})\t((?:.*\/)?SKILL\.md)$/s.exec(line))
      .filter((match) => match && !SKIP.test(match[2]) && match[2].startsWith(folders.get(project) ?? ''))
      .map(([, blob, path]) => ({ blob, path: path.replace(/\/?SKILL\.md$/, '') }))
      // The same skill is often copied for several assistants. Keep the plainest path.
      .sort((a, b) => /(^|\/)\./.test(a.path) - /(^|\/)\./.test(b.path) || a.path.length - b.path.length || (a.path < b.path ? -1 : 1))
    if (!files.length) return []
    const blobs = [...new Set(files.map((file) => file.blob))]
    const input = `${blobs.join('\n')}\n`
    // One request for all the files, instead of one each.
    const fetched = git('fetch', '-q', '--no-tags', '--no-write-fetch-head', '--filter=blob:none', '--stdin', 'origin')
    fetched.child.stdin.end(input)
    await fetched
    const batch = spawnSync('git', ['cat-file', '--batch'], { cwd: folder, env: ENV, input, maxBuffer: 256 * 1024 * 1024 })
    const texts = new Map(contents(batch.stdout).map((text, i) => [blobs[i], text]))
    const seen = new Set()
    const skills = []
    for (const { blob, path } of files) {
      const name = field(texts.get(blob), 'name')
      const description = shorten(field(texts.get(blob), 'description'))
      const key = name.toLowerCase()
      // Templates have placeholders such as {{name}} or <name>.
      if (!name || !description || /[{<[]/.test(name) || seen.has(key)) continue
      seen.add(key)
      skills.push({ name, description, path })
    }
    return skills.sort((a, b) => (a.path < b.path ? -1 : 1))
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
}

const old = existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, 'utf8')) : {}

if (process.argv.includes('--check')) {
  const missing = [...pinned.keys()].filter((project) => !old[project])
  const extra = Object.keys(old).filter((project) => !pinned.has(project))
  if (missing.length || extra.length) {
    console.error(`community/skills.json is out of date. Missing: ${missing.join(', ') || 'none'}. No longer linked: ${extra.join(', ') || 'none'}.\nRun: node scripts/index-community.mjs`)
    process.exit(1)
  }
  console.log(`community/skills.json covers all ${pinned.size} projects`)
} else {
  const next = {}
  const failed = []
  const queue = [...pinned.keys()]
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      for (let project = queue.shift(); project; project = queue.shift()) {
        const commit = pinned.get(project)
        if (old[project]?.commit === commit && !process.argv.includes('--all')) {
          next[project] = old[project]
          continue
        }
        try {
          next[project] = { commit, skills: await read(project, commit).catch(() => read(project, commit)) }
        } catch (error) {
          failed.push(project)
          console.error(`${project}: ${String(error.message).split('\n')[0]}`)
          // Keep what we knew. Its links still point to the version it was read from.
          if (old[project]) next[project] = old[project]
        }
      }
    })
  )
  const sorted = Object.keys(next).sort().map((project) => [project, next[project]])
  // One skill per line, so a weekly change is easy to read.
  const body = sorted.map(([project, { commit, skills }]) => {
    const list = skills.map((skill) => `\n      ${JSON.stringify(skill)}`).join(',')
    return `  ${JSON.stringify(project)}: {\n    "commit": "${commit}",\n    "skills": [${list}${list ? '\n    ' : ''}]\n  }`
  })
  writeFileSync(INDEX, `{\n${body.join(',\n')}\n}\n`)
  console.log(`\n${sorted.reduce((n, [, { skills }]) => n + skills.length, 0)} skills in ${sorted.length} community projects.`)
  if (failed.length) console.log(`Could not read: ${failed.sort().join(', ')}.`)
}
