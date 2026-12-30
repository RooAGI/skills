#!/usr/bin/env node
// Moves every community/ submodule link to the newest commit of its project.
// Asks GitHub for each commit; downloads nothing. Prints a Markdown summary.
//
//   node scripts/refresh-community.mjs           update the links in the Git index
//   node scripts/refresh-community.mjs --check   only print what would change

import { execFile, execFileSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const run = promisify(execFile)
const git = (args, options = {}) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', ...options })

const pinned = new Map(
  git(['ls-files', '--stage', 'community'])
    .split('\n')
    .filter((line) => line.startsWith('160000 '))
    .map((line) => [line.split('\t')[1], line.split(' ')[1]])
)

/** The newest commit on the project's default branch, or undefined if it can't be reached. */
async function latest(path) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const url = `https://github.com/${path.slice('community/'.length)}.git`
      const { stdout } = await run('git', ['ls-remote', url, 'HEAD'], { timeout: 30_000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } })
      const commit = stdout.split('\t')[0]
      if (/^[0-9a-f]{40}$/.test(commit)) return commit
    } catch {
      // Try again: one failed request doesn't mean the project is gone.
    }
  }
}

const moved = []
const unreachable = []
const queue = [...pinned.keys()]
await Promise.all(
  Array.from({ length: 10 }, async () => {
    for (let path = queue.shift(); path; path = queue.shift()) {
      const commit = await latest(path)
      if (!commit) unreachable.push(path)
      else if (commit !== pinned.get(path)) moved.push({ path, from: pinned.get(path), to: commit })
    }
  })
)

if (!pinned.size) throw new Error('No community submodules found')
// If many fail at once, GitHub or the network is the problem, not the projects.
if (unreachable.length > pinned.size / 4) throw new Error(`Could not reach ${unreachable.length} of ${pinned.size} projects`)

if (moved.length && !process.argv.includes('--check'))
  git(['update-index', '--index-info'], { input: moved.map((m) => `160000 ${m.to}\t${m.path}\n`).join('') })

const name = (path) => path.slice('community/'.length)
console.log(`${moved.length} of ${pinned.size} community projects have a newer version.`)
if (unreachable.length) {
  console.log('\nThese could not be reached. They may have been deleted or made private:\n')
  for (const path of unreachable.sort()) console.log(`- ${name(path)}`)
}
if (moved.length) {
  console.log('\nUpdated:\n')
  for (const { path, from, to } of moved.sort((a, b) => a.path.localeCompare(b.path)))
    console.log(`- [${name(path)}](https://github.com/${name(path)}/compare/${from.slice(0, 12)}...${to.slice(0, 12)})`)
}
