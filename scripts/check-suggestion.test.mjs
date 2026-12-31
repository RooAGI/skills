import assert from 'node:assert/strict'
import test from 'node:test'
import { projectIn, reply } from './check-suggestion.mjs'

test('finds the project in a link', () => {
  assert.equal(projectIn('see https://github.com/some-one/skills.git please'), 'some-one/skills')
  assert.equal(projectIn('https://github.com/a/b/tree/main/skills/x'), 'a/b')
  assert.equal(projectIn('https://github.com/a/b.'), 'a/b')
  for (const text of ['', undefined, 'no link', 'https://github.com/only-owner', 'https://example.com/a/b', 'https://github.com/a/..'])
    assert.equal(projectIn(text), undefined)
})

test('never repeats text by strangers', () => {
  assert.equal(projectIn('https://github.com/a/b`@everyone'), 'a/b')
  const answer = reply('a/b', { license: { spdx_id: 'MIT' }, description: '@someone' }, ['@someone/SKILL.md'], {})
  assert.ok(!answer.includes('@'))
})

test('says what matters about a project', () => {
  const files = ['one/SKILL.md', 'one/run.py', 'two/SKILL.md', 'two/notes.md']
  const answer = reply('a/b', { license: { spdx_id: 'MIT' } }, files, { packs: 0, listed: false })
  assert.match(answer, /New to us/)
  assert.match(answer, /MIT\. We may share it/)
  assert.match(answer, /found:\*\* 2, of which 1 include/)
  assert.match(reply('a/b', { license: null }, [], { listed: true }), /Already listed[\s\S]*no license file[\s\S]*none in the usual form/)
  assert.match(reply('a/b', { license: { spdx_id: 'GPL-3.0' } }, files, { packs: 1 }), /1 how-to comes[\s\S]*link to it instead/)
  assert.match(reply('a/b', undefined, [], {}), /could not open/)
  assert.match(reply(undefined, undefined, [], {}), /could not find a link/)
})
