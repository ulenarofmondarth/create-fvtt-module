# Working on the generator

```sh
pnpm install
pnpm generate                           # runs the command line from source
pnpm typecheck
pnpm test                               # generates into temporary directories and inspects the result
pnpm build                              # compiles generator/ to dist/, which is what the package ships
pnpm run test:smoke                     # packs the package, installs it, generates a project and runs its own checks; slow, uses the network
pnpm run test:smoke --javascript        # the same, for a JavaScript project
pnpm run test:smoke --lit               # the same, for a project set up for Lit; combines with --javascript
pnpm run test:smoke --no-ui-framework   # the same, for a project without a UI framework; combines with --javascript
pnpm run test:smoke --docs              # any of them, plus the Docker build of the documentation
```

The smoke test does not run the generated end-to-end tests: they need a Foundry VTT licence.

The sources are TypeScript that Node runs directly, but Node refuses to do that for files under `node_modules`, so the
published package contains the compiled `dist/` and the `templates/` only.

## This documentation

These pages are a documentation set too, `docs/`, named `developer`, with its contents in `docs/myst.yml`:

```sh
pnpm docs:developer:build   # docs/_build/html, in Docker
pnpm docs:developer:dev     # live preview on http://localhost:8000
pnpm docs:developer:check   # is GitHub Pages set up for it?
```

After updating `@mondarth/create-docs`, run `pnpm exec create-docs --dir docs` to bring the files it wrote up to date.
