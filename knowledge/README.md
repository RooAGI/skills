# Knowledge

The books and guides on [Membrick Knowledge](https://knowledge.rooagi.com).
The website, and the tools that make these files, are in
[RooAGI/membrick_knowledge](https://github.com/RooAGI/membrick_knowledge). It
builds from a fixed version of this folder, so a change here goes live when
that version is moved forward.

RooAGI Desktop's skill packs do not include this folder.

| Path | What it is |
| --- | --- |
| `catalog/sources.json` | Every book and subject. `status` is `ready` (hosted here), `links` (under copyright, so we only link to it) or `planned` |
| `catalog/skills.json` | Every guide: its author, original project, license and what we changed |
| `guides/<id>/` | Our copy of each guide, with its `LICENSE.txt` |
| `catalog/books/`, `images/<id>/` | Text and pictures for the reading pages (generated) |
| `packs/<id>/` | [Membrick](https://github.com/RooAGI/Membrick) packs (generated) |
| `skills/<id>/` | The same books as [Agent Skills](https://agentskills.io) (generated) |
| `harbor/<id>/` | [Harbor](https://docs.harborframework.com) tasks that test an agent on each book (generated). The download adds the pack |

## The one rule: we must be allowed to share it

Only add work that is in the public domain in the U.S., written by the U.S.
government, or under a license that allows sharing, changes and commercial use,
such as CC0, CC BY, CC BY-SA, MIT or Apache 2.0. "Free to read online" does not
mean free to copy. If you are not sure, open an issue first. Do not add private
or personal information.

## Fix a mistake

Names, descriptions and links are in `catalog/sources.json` and
`catalog/skills.json`. Edit them on GitHub and open a pull request.

Do not edit generated files by hand, because the changes would be lost. For a
mistake in a book's text, open an issue with the page address.

## Add a guide someone else wrote

1. Check its license against the rule above. Look for signs that it was copied
   from another project.
2. Read every file in it. It must be written instructions only: no programs, no
   hidden requests, and no steps that need files or skills we don't have.
3. Copy its folder to `guides/<id>/` and add its license text, with the
   copyright line, as `LICENSE.txt`.
4. Add an entry to `catalog/skills.json`: the author, the project with the commit
   you read, and what you changed.

## Add a book

Books are made by scripts in the website's repository. See its
[contributing guide](https://github.com/RooAGI/membrick_knowledge/blob/main/CONTRIBUTING.md).

## Licenses

Every book and guide keeps its own license. Books: `catalog/sources.json` and
each pack's `README.md`. Guides: `catalog/skills.json` and each `LICENSE.txt`.
The MIT license in this repository's root does not cover them.
