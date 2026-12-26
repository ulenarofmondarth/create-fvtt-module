# Releasing

Work lands on `dev` through pull requests; `main` only receives merges from `dev` (with a merge commit, never a
squash), and each merge may produce a release. Commits follow [Conventional Commits](https://www.conventionalcommits.org),
enforced by a commit hook and again in CI, with a mandatory scope.

| Workflow                                    | Runs on                                          | Does                                                                                                       |
| ------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Dev CI (`dev.yml`)                          | pushes to `dev`, pull requests, release          | commit messages, typecheck, format, build, unit tests with the coverage gate (to Codecov), the smoke tests |
| Release (`release.yml`)                     | pushes to `main`, by hand                        | Dev CI, then semantic-release; then fast-forwards `dev` onto the release commit, and publishes this documentation |
| Docs (`docs-create-fvtt-module-developer.yml`) | pull requests and pushes to `main` that change `docs/`, release, by hand | builds this documentation, and publishes it to GitHub Pages |
| CodeQL (`codeql.yml`)                       | pushes and pull requests to `dev`/`main`, weekly | code scanning of the TypeScript and of the workflows                                                       |
| Dependency review (`dependency-review.yml`) | pull requests                                    | fails pull requests that add vulnerable dependencies                                                       |

**CI passed** is the single check to require in branch protection. semantic-release works out the version from the
commits (`fix` → patch, `feat` → minor, `!` or `BREAKING CHANGE:` → major), publishes to npm, writes `CHANGELOG.md`,
commits it with the new version, and creates the GitHub release. If `dev` cannot be fast-forwarded, the workflow opens
a pull request from `main` to `dev` instead; merge it with a merge commit.

## GitHub setup

- **Branches**: `dev`, created from `main`, is the default branch. A ruleset on `dev` and `main` requires a pull request
  (0 approvals, merge commits allowed) and the **CI passed** check, and lets only the release App bypass it.
- **Release App**: semantic-release and the _Bring dev up to date_ job push to the protected branches as a GitHub App
  with **Contents**, **Pull requests** and **Issues** read and write, installed on this repository and on the rulesets'
  bypass list. Its Client ID is the variable `RELEASE_APP_CLIENT_ID` and its private key the secret
  `RELEASE_APP_PRIVATE_KEY`.
- **npm**: publishing uses [trusted publishing](https://docs.npmjs.com/trusted-publishers): the registry accepts the
  identity of `.github/workflows/release.yml` in place of a token.
- **GitHub Pages**: _Settings → Pages → Source_ is **GitHub Actions**, and _Settings → Environments → github-pages_
  allows `main` to deploy. `pnpm docs:developer:check` checks both.
- **Codecov**: the secret `CODECOV_TOKEN` uploads the unit coverage. It is optional; without it the upload is skipped
  and CI still passes.
