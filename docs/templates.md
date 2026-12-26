# Editing the templates

- Use triple braces, `{{{moduleTitle}}}`, so that Handlebars does not HTML-escape the value.
- Inside string literals use the helpers: `{{{json value}}}` for JSON and YAML, and `{{{ts value}}}` for
  TypeScript. They add the quotes and escape the value. `{{{concat a 'b' c}}}` joins values.
- In a `.hbs` file, write a literal `{{` as `\{{`.
- Keep TypeScript templates to syntax that can be erased: no enums, namespaces or parameter properties. A comment
  inside an `interface` or `type` goes with it, so say there only what a JavaScript reader can do without.
- Wrap whatever only one language has in `{{#if typescript}}…{{else}}…{{/if}}`, and write the extension of a source file
  as `{{{ext}}}` wherever one is named (`vite.config.{{{ext}}}`). That includes prose: a JavaScript project must not
  mention TypeScript, and a test checks that it does not.
- Likewise wrap everything to do with a UI framework in `{{#if svelte}}…{{/if}}` or `{{#if lit}}…{{/if}}`: a project
  must not mention a framework it was not set up for, and a test checks that too. Handlebars has no "and", so nest the
  blocks for what needs both.
- Handlebars reads `{{{` and `}}}` wherever they occur, so a block cannot sit directly inside braces, as in a glob like
  `*.{ts,js}`. Give each alternative its own complete line instead.
- List a new documentation page in `templates/module/docs/myst.yml.hbs`: mystmd builds no other.
- Do not add a file named `.gitignore`, `.npmrc` or `pnpm-lock.yaml`: package managers leave those out of a published
  package. Store it under another name and add the pair to `STORED_AS` in `generator/scaffold.ts`, as is done for
  `_gitignore` and `_pnpm-lock.yaml`.

## The template lockfiles

Each combination of language and UI framework has different dependencies, so each has its own lockfile, such as
`templates/typescript-svelte/_pnpm-lock.yaml` and `templates/javascript-lit/_pnpm-lock.yaml`. The one for the
project's combination is copied into it as `pnpm-lock.yaml`, so each new project starts with the dependency versions
the template was last tested with. This matters most for `fvtt-types`, which tracks the `main` branch of its
repository: the lockfile keeps new TypeScript projects on a commit known to work.

To move the template to current versions:

1. Delete the six lockfiles.
2. Run the smoke test once for each combination, with `--update-lockfile`:

   ```sh
   pnpm run test:smoke --update-lockfile
   pnpm run test:smoke --lit --update-lockfile
   pnpm run test:smoke --no-ui-framework --update-lockfile
   pnpm run test:smoke --javascript --update-lockfile
   pnpm run test:smoke --javascript --lit --update-lockfile
   pnpm run test:smoke --javascript --no-ui-framework --update-lockfile
   ```

After changing the dependencies in `templates/module/package.json.hbs`, update all six lockfiles the same way: the
generated CI installs with `--frozen-lockfile`.
