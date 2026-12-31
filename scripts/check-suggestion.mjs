#!/usr/bin/env node
// First look at a "Suggest a skill" issue: is the project public, new to us and openly licensed?
// Reads the issue text from ISSUE_BODY and prints a Markdown reply.
// The text and the project are by strangers, so only a checked project name, numbers and our own
// words go in the reply. Nothing from the project is downloaded or run.
//
//   ISSUE_BODY="https://github.com/owner/project" node scripts/check-suggestion.mjs

import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PROGRAM = /\.(py|js|mjs|cjs|ts|tsx|sh|bash|ps1|rb|go|rs|php|pl|swift|java|c|cpp|exe|bat)$/i
/** Licenses that let us put an edited copy in a pack. */
const OPEN = new Set(['MIT', 'MIT-0', 'Apache-2.0', 'ISC', 'BSD-2-Clause', 'BSD-3-Clause', '0BSD', 'CC0-1.0', 'CC-BY-4.0', 'CC-BY-SA-4.0', 'Unlicense'])

/** The first GitHub project linked in a text, as owner/project. */
export function projectIn(text) {
  const [, owner, name] = /https?:\/\/(?:www\.)?github\.com\/([A-Za-z0-9][A-Za-z0-9-]{0,38})\/([A-Za-z0-9._-]{1,100})/i.exec(text ?? '') ?? []
  const project = name?.replace(/\.git$/i, '').replace(/\.+$/, '')
  return project ? `${owner}/${project}` : undefined
}

/** The reply, from what GitHub says about the project. `info` is undefined if it can't be seen. */
export function reply(project, info, files, known) {
  if (!project) return 'Thank you! I could not find a link to a GitHub project here. Please edit your message and add one, such as `https://github.com/someone/their-skills`.'
  if (!info) return `Thank you! I could not open \`${project}\`. It may be private, or the link may have a typing mistake. Please check it and edit your message.`
  const skills = files.filter((path) => /(^|\/)SKILL\.md$/.test(path))
  const folders = skills.map((path) => path.slice(0, -'SKILL.md'.length))
  const withPrograms = folders.filter((folder) => files.some((path) => path.startsWith(folder) && PROGRAM.test(path))).length
  const license = info.license?.spdx_id
  const lines = [
    known.packs ? `- **Already in our packs:** ${known.packs === 1 ? '1 how-to comes' : `${known.packs} how-tos come`} from this project. Tell us if you mean another one in it.`
      : known.listed ? '- **Already listed:** we link to this project. We will look at whether a how-to from it fits a pack.'
        : '- **New to us.**',
    license && OPEN.has(license) ? `- **License:** ${license}. We may share it with credit.`
      : license && license !== 'NOASSERTION' ? `- **License:** ${license}. We may need to link to it instead of adding it to a pack.`
        : license ? '- **License:** there is one, but I could not recognize it. A person will read it.'
          : '- **License:** I found no license file. If you are the author, please add one, such as MIT, or tell us here that we may share it. If you are not, we can ask the author.',
    skills.length ? `- **Skills found:** ${skills.length.toLocaleString('en-US')}${withPrograms ? `, of which ${withPrograms.toLocaleString('en-US')} include programs. We only take written instructions` : ', all written instructions only'}.`
      : '- **Skills found:** none in the usual form (a file named `SKILL.md`). A person will look for how-tos.',
  ]
  if (info.archived) lines.push('- **Archived:** its owner no longer updates it.')
  if (info.fork) lines.push('- **Copy:** this is a copy of another project. We prefer the original.')
  return `Thank you for the suggestion! This is an automatic first check of \`${project}\`:\n\n${lines.join('\n')}\n\nNext, a person at RooAGI reads it in full. If it fits, we test it and add it with credit to its author.`
}

async function github(path) {
  const token = process.env.GH_TOKEN
  const response = await fetch(`https://api.github.com/${path}`, {
    headers: { accept: 'application/vnd.github+json', 'user-agent': 'skills-suggestion-check', ...(token && { authorization: `Bearer ${token}` }) },
    signal: AbortSignal.timeout(30_000),
  })
  if ([404, 409, 451].includes(response.status)) return undefined // missing, empty or blocked
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${path}`)
  return response.json()
}

function knownIn(project) {
  const wanted = project.toLowerCase()
  const read = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'))
  const guides = read('knowledge/catalog/skills.json')
  const urls = [
    ...readdirSync(join(ROOT, 'knowledge/skill-packs')).flatMap((id) => read(`knowledge/skill-packs/${id}/source.json`).skills.map((skill) => skill.url ?? '')),
    ...guides.skills.map((skill) => guides.projects[skill.project].url),
  ]
  return {
    packs: urls.filter((url) => projectIn(url)?.toLowerCase() === wanted).length,
    listed: read('community/projects.json').some((item) => item.repo.toLowerCase() === wanted),
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const asked = projectIn(process.env.ISSUE_BODY)
  const info = asked && (await github(`repos/${asked}`))
  const project = info?.full_name ?? asked // a renamed project has a new name
  const tree = info && (await github(`repos/${project}/git/trees/HEAD?recursive=1`))
  console.log(reply(project, info && !info.private ? info : undefined, (tree?.tree ?? []).map((file) => file.path), project ? knownIn(project) : {}))
}
