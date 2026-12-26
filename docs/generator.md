# How the generator works

| Path                                  | Purpose                                                                            |
| ------------------------------------- | ---------------------------------------------------------------------------------- |
| `generator/index.ts`                  | The library entry point: `generate` and the exported types                         |
| `generator/cli.ts`                    | The command line: options, prompts, and the call to `generate`                     |
| `generator/questions.ts`              | The questions, as data                                                             |
| `generator/answers.ts`                | Validation of the answers and the values derived from them                         |
| `generator/render.ts`                 | Handlebars and its helpers                                                         |
| `generator/scaffold.ts`               | Writing, setting up the documentation, formatting, `git init` and `pnpm install`   |
| `generator/javascript.ts`             | Stripping the types from a TypeScript template for a JavaScript project            |
| `templates/module/`                   | The project that is generated, whatever its language and UI framework              |
| `templates/typescript/`               | What only a TypeScript project gets: `tsconfig*.json` and the type augmentations   |
| `templates/svelte/`                   | What only a Svelte project gets: `svelte.config.js` and the unit tests' setup      |
| `templates/<language>-<uiFramework>/` | What only that combination gets: its lockfile                                      |
| `tests/`                              | Unit tests of the generator                                                        |
| `scripts/smoke.ts`                    | Packs the generator, generates from the package, and runs the project's own checks |

A project is `templates/module/` with these laid over it, where they exist: the tree of its language, the tree of its
UI framework, and the tree of both together, such as `templates/javascript-none/`. Files ending in `.hbs` are rendered with
Handlebars and lose the extension. Every other file is copied byte for byte, so MyST pages and any workflow that is not
a template can use `{{ }}` freely. After rendering, the generator formats the project with the project's own Prettier
configuration, so the output passes its format check whatever the length of the names.

The generator also creates the development server's data directory, `.foundryvtt/data`, down to the point inside it
where the container mounts the project's build as a module. Docker would create whatever is missing of that as root; created
here, it belongs to whoever generated the project. The directory is not committed, so the project's `serve:vtt` script
creates it again in a fresh clone.

The templates are written once, in TypeScript. For a JavaScript project the generator strips the types from every
`.ts` file (not `.d.ts`) and writes it as `.js`, so the two languages cannot drift apart.

## The generated documentation

A project's documentation is one set, `docs/`, of
[`@mondarth/create-docs`](https://mondarth.github.io/docs/developer/create-docs/), named `guide`, internal, and published
to the project's own GitHub Pages. The templates hold what `create-docs` leaves to the project: the manifest
(`docs/mondarth-docs.json`), the contents (`docs/myst.yml`) and the pages. Once they are written, `documentProject` in
`generator/scaffold.ts` runs the `create-docs` command on them, which adds the rest: `docs/compose.yaml`,
`docs/.gitignore`, the workflow, the `docs:guide:*` scripts, and the lock file by which it later tells its own files from
changed ones. Do not add those to the templates.

The generator depends on one exact version of `create-docs`, so what it writes changes only with a release of the
generator. The version in `templates/module/package.json.hbs` must be the same; a test checks it.
