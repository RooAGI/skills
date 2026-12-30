// Builds the skill packs into a temp dir and checks the invariants the
// manifest must hold. Run: node --test scripts/build-skill-packs.test.mjs
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const build = (out) =>
  execFileSync('node', [join(ROOT, 'scripts/build-skill-packs.mjs'), '--out', out], { cwd: ROOT })
const manifest = (out) => JSON.parse(readFileSync(join(out, 'skills.json'), 'utf8'))

function discovered() {
  const names = []
  const walk = (dir) => {
    if (existsSync(join(dir, 'SKILL.md'))) {
      const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(join(dir, 'SKILL.md'), 'utf8'))
      const line = m?.[1].split(/\r?\n/).find((l) => l.startsWith('name:'))
      names.push(line.slice(5).trim().replace(/^["']|["']$/g, ''))
      return
    }
    for (const e of readdirSync(dir, { withFileTypes: true }))
      if (e.isDirectory()) walk(join(dir, e.name))
  }
  for (const base of ['rooagi', 'vendor']) if (existsSync(join(ROOT, base))) walk(join(ROOT, base))
  return names
}

test('every skill lands in exactly one pack, with one default pack', () => {
  const out = mkdtempSync(join(tmpdir(), 'skill-packs-'))
  try {
    build(out)
    const { schemaVersion, packs } = manifest(out)
    assert.equal(schemaVersion, 1)
    assert.equal(packs.filter((p) => p.default).length, 1)
    const placed = packs.flatMap((p) => p.skills)
    assert.equal(placed.length, new Set(placed).size, 'a skill is in two packs')
    assert.deepEqual([...placed].sort(), [...discovered()].sort())
    for (const pack of packs) {
      assert.match(pack.artifact.sha256, /^[0-9a-f]{64}$/)
      assert.ok(pack.artifact.size > 0)
      assert.ok(statSync(join(out, `${pack.id}-${pack.version}.tar.gz`)).size === pack.artifact.size)
    }
  } finally {
    rmSync(out, { recursive: true, force: true })
  }
})

test('the same content builds byte-identical archives', () => {
  const a = mkdtempSync(join(tmpdir(), 'skill-packs-a-'))
  const b = mkdtempSync(join(tmpdir(), 'skill-packs-b-'))
  try {
    build(a)
    build(b)
    for (const pack of manifest(a).packs) {
      const other = manifest(b).packs.find((p) => p.id === pack.id)
      assert.equal(pack.artifact.sha256, other.artifact.sha256, pack.id)
    }
  } finally {
    rmSync(a, { recursive: true, force: true })
    rmSync(b, { recursive: true, force: true })
  }
})

test('a vendored pack carries the source LICENSE and ATTRIBUTION', () => {
  const out = mkdtempSync(join(tmpdir(), 'skill-packs-lic-'))
  const extract = mkdtempSync(join(tmpdir(), 'skill-packs-x-'))
  try {
    build(out)
    const security = manifest(out).packs.find((p) => p.id === 'security')
    execFileSync('tar', ['-xzf', join(out, `security-${security.version}.tar.gz`), '-C', extract])
    assert.ok(existsSync(join(extract, 'vendor/vulnhunter/LICENSE')))
    assert.ok(existsSync(join(extract, 'vendor/vulnhunter/ATTRIBUTION.md')))
    assert.ok(existsSync(join(extract, 'vendor/vulnhunter/vulnhunt/SKILL.md')))
  } finally {
    rmSync(out, { recursive: true, force: true })
    rmSync(extract, { recursive: true, force: true })
  }
})
