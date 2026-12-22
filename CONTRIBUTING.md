# Contributing

How to add, change and update the components, and how to record a change.
The conventions these steps rely on are in `AGENTS.md`. Everything runs inside
the Docker `app` service (`task up` starts it).

## Adding a shadcn component

1. Generate it and reformat it to the repository's style:

   ```bash
   docker compose exec app sh -c "npx shadcn@latest add <name>"
   docker compose exec app yarn prettier
   ```

2. Check what it imports. A component that pulls in Radix or `cmdk` does not
   belong here; `command.tsx` is written on Base UI instead for that reason.
3. Write `stories/ui/<Name>.stories.tsx` with a story for every variant and
   state, and a `play` function for anything that moves or takes input.
4. Write `stories/ui/guides/<Name>Guide.tsx` in the shape of the other
   guideline pages, every text in Japanese and English, and add a
   `Guidelines` story that renders it. The rules Markdown picks up every
   stories file that exports a story named `Guidelines`.
5. Run `node scripts/registry.mjs` so that `registry.json` lists the new
   files.
6. Run the checks (below) and add a line to `CHANGELOG.md`.

## Writing a component of your own

Build it on a Base UI primitive in `components/ui`, and follow steps 3 to 6
above. It is done when it meets the list under "Components the repository
writes itself" in `AGENTS.md`: stories in light and dark, a keyboard `play`
test, a `Guidelines` page, no break at a phone width, and only tokens from the
Foundations pages.

## Changing a component

- A change to a file that shadcn generated is a local change: add it to the
  list in `AGENTS.md` ("`shadcn add` and `shadcn init --reinstall` overwrite
  files in `components/ui`"), or the next update will remove it.
- A change to how something looks needs before and after screenshots, in
  light and dark, in the pull request.
- A change to the foundations (`app/foundations.css`,
  `app/color-themes.css`) also updates the page that documents it under
  `stories/foundations/`.
- Fix markup that fails the accessibility check instead of turning the rule
  off. `AGENTS.md` says which axe rules are narrowed and why.

## Updating the shadcn components

Follow the upstream changes as they come. Before taking one, look at what it
would change:

```bash
docker compose exec app npx shadcn add <name> --diff
```

The lines marked `-` are this repository's file and the lines marked `+` are
shadcn's. Where they differ only by a local change from the list in
`AGENTS.md`, there is nothing to take. Otherwise:

1. Overwrite the file and reformat it:

   ```bash
   docker compose exec app sh -c "npx shadcn@latest add <name> --overwrite"
   docker compose exec app yarn prettier
   ```

2. Put the local changes for that file back, using the list in `AGENTS.md`.
3. Read `git diff`: what is left should be shadcn's change alone.
4. Run the checks and add a line to `CHANGELOG.md`.

## Updating Base UI and other dependencies

1. Read the release notes between the two versions
   (<https://github.com/mui/base-ui/releases> for Base UI).
2. Raise the version with `docker compose exec app yarn upgrade <package>@<version>`.
3. Run the checks. `.storybook/a11y.ts` relies on two attributes Base UI puts
   on the page, `data-base-ui-focus-guard` and `data-base-ui-inert`; if Base UI
   renames them, the `aria-hidden-focus` rule starts failing on popups.
4. Add a line to `CHANGELOG.md` when a distributed file or its behavior
   changes.

## Checks before a pull request

```bash
docker compose exec app yarn lint
docker compose exec app yarn typecheck
docker compose exec app yarn build
docker compose exec app node scripts/registry.mjs --check
task test:stories
```

CI runs the same checks, and also installs every registry item into an empty
Next.js project and builds it.

## Recording a change

`CHANGELOG.md` is for the projects that take next-base's registry items and
rules. Add a line under `[Unreleased]` when a pull request changes a file that
a registry item contains, the foundations, or a page whose rules are published
(`Foundations/*`, `Patterns/*` and every `Guidelines` story). Put it under
`Added`, `Changed`, `Deprecated`, `Removed` or `Fixed`, start it with the item's
name (`button`, `data-table`), and say what a project sees: a new prop, a
different color, a different element. Changes to stories, scripts and CI need
no line.

## Releasing a version

1. Choose the version. While it starts with 0, a change that needs code in a
   project to change (a removed or renamed prop, a different element type)
   raises the minor version; anything else raises the patch version.
2. In `CHANGELOG.md`, rename `[Unreleased]` to the version with the date, add
   an empty `[Unreleased]` above it, and update the compare links at the
   bottom.
3. Set the same version in `package.json`.
4. After the pull request is merged, tag the merge commit and push the tag:

   ```bash
   git tag -a v<version> <merge commit> -m "next-base <version>"
   git push origin v<version>
   ```

5. Create the GitHub Release for the tag. Its notes are that version's
   section of `CHANGELOG.md`:

   ```bash
   node scripts/release-notes.mjs <version> |
     gh release create v<version> --verify-tag --title v<version> --notes-file -
   ```

The `Pages` workflow has already published the registry from `master`; the
tag and the Release mark which commit a version is and what changed in it.
