# Community skill projects

Projects on GitHub with skills for AI agents, mostly by other people. Browse their
skills by subject on [Membrick Knowledge](https://knowledge.rooagi.com).

| Path | What it is |
| --- | --- |
| `projects.json` | Every project: its name, description, topic and license, as stated on 2026-12-30. `folder` limits it to one folder, and `commit` pins a project that has no submodule |
| `skills.json` | The skills in each project: name, short description and path (generated) |
| `<owner>/<project>/` | A Git submodule: a link to one exact version, not a copy |

**Nobody at RooAGI has reviewed these.** The websites list them with a link to
GitHub and say so. They are not shipped with RooAGI Desktop, and the submodules
are not downloaded with this repository. Some include programs.

A few projects have no submodule here, because `sources.json` already pins them.

A weekly job moves the links to each project's newest version and opens a pull
request. It also updates `skills.json` and reports projects that have disappeared.

To look at one:

```sh
git submodule update --init --checkout community/<owner>/<project>
```

To add or remove a project, change its submodule and its line in `projects.json`,
then run `node scripts/index-community.mjs`. Topics are listed in
`knowledge/catalog/skills.json`.

To ship a project's skills with Desktop, review them and check the license, then
move the project to `upstream/` and add it to `sources.json`. Where no license is
stated, or it rules out our use, ask the author first.
