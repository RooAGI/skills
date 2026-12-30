#!/usr/bin/env node
// Builds the skill packs Desktop downloads at runtime, like components:
// one .tar.gz per pack plus a skills.json manifest with each pack's SHA-256.
//
//   node scripts/build-skill-packs.mjs --out dist-skills [--base-url https://.../download]
//
// A pack's tarball holds its skills at their repository paths (rooagi/<name>
// or vendor/<source>/<name>), so an installed pack drops straight into
// <userData>/skills and the skill loader finds it the same way it finds the
// bundled catalog. The source LICENSE and ATTRIBUTION.md of every vendor
// folder a pack draws from travel with it.
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync
} from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const fail = (message) => {
  console.error(`error: ${message}`)
  process.exit(1)
}

const { values } = parseArgs({
  options: {
    out: { type: 'string', default: 'dist-skills' },
    'base-url': {
      type: 'string',
      default: 'https://github.com/RooAGI/skills/releases/latest/download'
    }
  }
})

/** The frontmatter name of a SKILL.md, used to assign a skill to a pack. */
function skillName(file) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))
  const line = match?.[1].split(/\r?\n/).find((entry) => entry.startsWith('name:'))
  return line
    ? line
        .slice('name:'.length)
        .trim()
        .replace(/^["']|["']$/g, '')
    : undefined
}

/** Every shippable skill folder, by its repository-relative path. */
function discoverSkills() {
  const skills = []
  const walk = (directory) => {
    if (existsSync(join(directory, 'SKILL.md'))) {
      const name = skillName(join(directory, 'SKILL.md'))
      if (!name) fail(`${relative(ROOT, directory)}/SKILL.md has no name`)
      skills.push({ name, path: relative(ROOT, directory).split('\\').join('/') })
      return
    }
    for (const entry of readdirSync(directory, { withFileTypes: true }))
      if (entry.isDirectory()) walk(join(directory, entry.name))
  }
  for (const base of ['rooagi', 'vendor']) if (existsSync(join(ROOT, base))) walk(join(ROOT, base))
  return skills
}

/** The LICENSE and ATTRIBUTION.md beside a vendored source, when the path has them. */
function sourceFiles(skillPath) {
  if (!skillPath.startsWith('vendor/')) return []
  const source = skillPath.split('/').slice(0, 2).join('/')
  return ['LICENSE', 'ATTRIBUTION.md']
    .map((file) => `${source}/${file}`)
    .filter((file) => existsSync(join(ROOT, file)))
}

function sha256(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex')
}

function tarVersion() {
  try {
    return execFileSync('tar', ['--version'], { encoding: 'utf8' })
  } catch {
    return ''
  }
}
const GNU_TAR = /GNU tar/.test(tarVersion())

/**
 * Writes a deterministic `.tar.gz` of `paths` (relative to ROOT) to `archive`.
 * GNU tar pins owner, order and mtime; bsdtar gets a pre-sorted list and stable
 * file mtimes. Both pipe through `gzip -n`, which omits the name and timestamp
 * the gzip header would otherwise carry.
 */
function writeArchive(archive, paths) {
  const sorted = [...paths].sort()
  const list = `${archive}.list`
  writeFileSync(list, `${sorted.join('\n')}\n`)
  try {
    const flags = GNU_TAR
      ? "--format=ustar --numeric-owner --owner=0 --group=0 --mtime='UTC 2020-01-01' --sort=name"
      : '--format ustar --numeric-owner --uid 0 --gid 0'
    execFileSync('sh', ['-c', `tar ${flags} -cf - -T "$1" | gzip -n > "$2"`, 'sh', list, archive], {
      cwd: ROOT
    })
  } finally {
    rmSync(list, { force: true })
  }
}

function main() {
  const { packs } = JSON.parse(readFileSync(join(ROOT, 'packs.json'), 'utf8'))
  const defaults = packs.filter((pack) => pack.default)
  if (defaults.length !== 1) fail('exactly one pack must be marked "default"')
  const fallback = defaults[0]

  const byName = new Map()
  for (const pack of packs) for (const name of pack.skills ?? []) byName.set(name, pack.id)

  const members = new Map(packs.map((pack) => [pack.id, []]))
  for (const skill of discoverSkills()) {
    const packId = byName.get(skill.name) ?? fallback.id
    if (!members.has(packId)) fail(`skill ${skill.name} names unknown pack ${packId}`)
    members.get(packId).push(skill)
  }
  // A listed skill that does not exist is a typo in packs.json.
  const found = new Set([...members.values()].flat().map((skill) => skill.name))
  for (const pack of packs)
    for (const name of pack.skills ?? [])
      if (!found.has(name)) fail(`pack ${pack.id} lists "${name}", which no skill has`)

  const out = resolve(ROOT, values.out)
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })
  const baseUrl = values['base-url'].replace(/\/$/, '')

  const manifest = { schemaVersion: 1, packs: [] }
  for (const pack of packs) {
    const skills = members.get(pack.id).sort((a, b) => (a.path < b.path ? -1 : 1))
    if (!skills.length) fail(`pack ${pack.id} has no skills`)
    const paths = [...new Set(skills.flatMap((skill) => [skill.path, ...sourceFiles(skill.path)]))]
    const archiveName = `${pack.id}-${pack.version}.tar.gz`
    const archive = join(out, archiveName)
    writeArchive(archive, paths)
    manifest.packs.push({
      id: pack.id,
      name: pack.name,
      description: pack.description,
      version: pack.version,
      default: Boolean(pack.default),
      skills: skills.map((skill) => skill.name).sort(),
      artifact: {
        url: `${baseUrl}/${archiveName}`,
        sha256: sha256(archive),
        size: statSync(archive).size
      }
    })
    console.log(`${pack.id}: ${skills.length} skills, ${statSync(archive).size} bytes`)
  }

  writeFileSync(join(out, 'skills.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`Wrote ${join(values.out, 'skills.json')} with ${manifest.packs.length} packs.`)
}

main()
