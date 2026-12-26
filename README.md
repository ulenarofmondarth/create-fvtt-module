# create-fvtt-module

[![Dev CI](https://github.com/ulenarofmondarth/create-fvtt-module/actions/workflows/dev.yml/badge.svg?branch=dev)](https://github.com/ulenarofmondarth/create-fvtt-module/actions/workflows/dev.yml)
[![Release](https://github.com/ulenarofmondarth/create-fvtt-module/actions/workflows/release.yml/badge.svg)](https://github.com/ulenarofmondarth/create-fvtt-module/actions/workflows/release.yml)
[![codecov](https://codecov.io/gh/ulenarofmondarth/create-fvtt-module/branch/dev/graph/badge.svg)](https://codecov.io/gh/ulenarofmondarth/create-fvtt-module)
[![npm version](https://img.shields.io/npm/v/@mondarth/create-fvtt-module)](https://www.npmjs.com/package/@mondarth/create-fvtt-module)
[![Node.js version](https://img.shields.io/node/v/@mondarth/create-fvtt-module)](package.json)
[![Foundry VTT version](https://img.shields.io/badge/Foundry%20VTT-v14%2B-ff6400)](https://foundryvtt.com)
[![Licence](https://img.shields.io/npm/l/@mondarth/create-fvtt-module)](LICENSE)

Creates a complete, working project for a Foundry VTT module (version 14 and later) from a handful of answers.

```sh
pnpm create @mondarth/fvtt-module
```

**Note:** There is a default 24 hrs delay on accessing modules uploaded to `npmjs.org`. Just pin the sepcific verson if you are unsure, e.g. `pnpm create @mondarth/fvtt-module@0.4.2`.

The generated project has no module code beyond an entry point that logs on `init`. What it has is the tooling:

- strict TypeScript with the League `fvtt-types`, or plain JavaScript if you prefer, bundled by Vite into one ES
  module
- Svelte 5 or Lit ready for UI, unless you choose to do without a UI framework
- Vitest unit tests with Foundry mocks and enforced coverage thresholds
- Playwright end-to-end tests against a real, pinned Foundry VTT server in Docker (Chromium, Firefox, WebKit)
- ESLint, Prettier and, in a TypeScript project, type-checked lint rules and (with Svelte) `svelte-check`
- Husky hooks, lint-staged, Commitizen and commitlint enforcing Conventional Commits
- semantic-release, which stamps `module.json`, zips the Foundry package and publishes the GitHub release
- a `dev` → `main` pull request workflow: GitHub Actions for CI (with Codecov), end-to-end tests, releases by a GitHub
  App (and, for a listed module, to Foundry VTT's package listing), documentation, CodeQL, dependency review and Dependabot
- [mystmd](https://mystmd.org) documentation, set up by `@mondarth/create-docs`, built entirely inside Docker and
  published to GitHub Pages
- a Docker Compose development Foundry VTT server with a Vite dev server in front of it

## Requirements

- Node.js 26 or later (a TypeScript project's scripts are TypeScript run directly by Node)
- pnpm
- git
- Docker, for the generated project's documentation, development server and end-to-end tests

## Generating a module

```sh
pnpm create @mondarth/fvtt-module [destination]
# or
npm create @mondarth/fvtt-module [destination]
```

You are asked for:

| Answer             | Used for                                                                                        |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| `moduleId`         | The Foundry package ID, bundle name, localization key and container mount point                 |
| `moduleTitle`      | The title in `module.json`, the documentation and the README                                    |
| `description`      | `module.json`, `package.json`, the README and the documentation home page                       |
| `authorName`       | `module.json`, `package.json`, the licence and the documentation                                |
| `authorEmail`      | Optional. The author entry in `module.json`                                                     |
| `authorUrl`        | Optional. The author entry in `module.json`                                                     |
| `authorDiscord`    | Optional. The author entry in `module.json`                                                     |
| `githubOwner`      | Repository, manifest, download and GitHub Pages URLs                                            |
| `repoName`         | The same URLs. Defaults to the module ID                                                        |
| `foundryVersion`   | The exact Foundry VTT build of the development server and the end-to-end tests                  |
| `systemId`         | The game system the end-to-end test world is created with                                       |
| `systemUrl`        | The release `.zip` of that system, pinned for the tests. Known for `dnd5e`, asked for otherwise |
| `restrictToSystem` | Whether `module.json` declares that system as required                                          |
| `language`         | `typescript` (the default) or `javascript`: what the source, tests and scripts are written in   |
| `uiFramework`      | `svelte` (the default), `lit` or `none`: the UI framework the project is set up for             |
| `destination`      | Where to create the project. Defaults to `./<moduleId>`                                         |
| `gitInit`          | Whether to run `git init` there                                                                 |
| `install`          | Whether to run `pnpm install` there                                                             |

### TypeScript or JavaScript

A TypeScript project is the default. Answer `javascript` (`--language javascript`) for the same project without
TypeScript: the same source, tests and scripts as `.js` files, and no `typescript`, `fvtt-types`, `tsconfig.json`,
`pnpm typecheck` or `svelte-check`. Its ESLint configuration lists the Foundry globals instead of reading them from
types, and its documentation and workflows describe the checks it actually has.

### Svelte, Lit or no UI framework

A project is set up for one UI framework, or for none. Only the tooling is set up; no component is generated.

| `--ui-framework`   | What the project gets                                                                              |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| `svelte` (default) | Svelte 5, its Vite, ESLint and Prettier plugins, Testing Library, and `svelte-check` in TypeScript |
| `lit`              | [Lit](https://lit.dev) 3, its ESLint plugin, and decorators enabled in TypeScript                  |
| `none`             | Neither: build your UI on Foundry's own `ApplicationV2`, or add the framework you prefer           |

Either framework also gets a section of the project's documentation on why it is there, and coverage of
`src/component`. A project mentions no framework but its own. The choice is independent of the language, so there are
six kinds of project.

The generator refuses to write into a directory that already has content unless it is run with `--force`.

To skip the prompts, give the answers as options; `--help` lists them all. Anything left out is still asked for,
unless `--yes` is given or there is no terminal, in which case the defaults are used and a missing answer that has no
default is an error:

```sh
pnpm create @mondarth/fvtt-module ./arcane-ledger \
  --module-id arcane-ledger --description "Keeps the party accounts." \
  --author-name "A. Scribe" --github-owner Scribes-Guild \
  --foundry-version 14.368.0 --no-install --yes
```

With `npm create`, put `--` before the options so that npm passes them on.

## Using the generator from another tool

The package is also a library, so a tool can ask the questions its own way and then generate:

```ts
import { generate, questions, type Answers } from "@mondarth/create-fvtt-module";

// `questions` describes every answer: its name, its prompt, its default, and its validation or its choices.
const answers: Answers = await askYourOwnWay(questions);
const { destination, files } = await generate(answers, { onStep: console.log });
```

`generate` validates the answers before it writes anything and throws an `Error` naming the first invalid one. It
runs `git init` and `pnpm install` in the new project when `answers.gitInit` and `answers.install` are set.

## After generating

The new project's `docs/developers/github-setup.md` walks through setting up GitHub, `docs/developers/workflow.md`
describes the workflow, and `CONTRIBUTING.md` the checks. In short:

1. Copy `.foundryvtt/secrets.example.json` to `.foundryvtt/secrets.json` and fill it in to run the development server.
2. Commit. The commit hooks are already active, so the first commit must be a Conventional Commit with a scope, such
   as `chore(project): scaffold the module`.
3. Create the GitHub repository, and a GitHub App for releases. Add the App's `RELEASE_APP_CLIENT_ID` variable and
   `RELEASE_APP_PRIVATE_KEY` secret, and the `FOUNDRY_USERNAME`, `FOUNDRY_PASSWORD`, `FOUNDRY_LICENSE_KEY` and
   `FOUNDRY_ADMIN_KEY` secrets for the end-to-end tests (`CODECOV_TOKEN` and
   `FOUNDRY_PACKAGE_RELEASE_TOKEN` are optional).
4. Push `main`, create `dev` from it and make `dev` the default branch.
5. Protect both branches with rulesets that require pull requests and the **CI passed** check (plus **E2E passed** on
   `main`), with the release App as the only bypass.

From then on, changes reach `dev` through pull requests, and merging `dev` into `main` releases them. Versions start at
`0.x`: the release workflow tags the first commit `v0.0.0` on its first run, so the first `feat` commit to reach `main`
is released as `0.1.0`. If a workflow file has changed since the first commit, it tags the last commit that changed one
instead; the project's `CONTRIBUTING.md` explains why and what to do about it.

## Working on the generator

The developer guide, in [`docs/`](docs/index.md), describes [how the generator works](docs/generator.md),
[editing its templates](docs/templates.md), [the commands for working on it](docs/development.md) and
[how it is released](docs/releasing.md). See also [CONTRIBUTING](CONTRIBUTING.md).

## Supporting the project

If you find this useful, you can support its development on [Patreon](https://patreon.com/Mondarth) or
[Ko-fi](https://ko-fi.com/ulenarofmondarth).

## AI Disclosure

Claude Opus 5.5 and 5.6 were used in part for:

- Code generation
- Tool configuration
- Debugging
- Documentation

A human has reviewed all AI material against internal standards.
