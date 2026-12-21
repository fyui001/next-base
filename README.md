# next-base

A general-purpose [Next.js](https://nextjs.org) base: an opinionated starting
point with a shadcn/ui design system, a light/dark/system theme, a generic data
table, a provider-agnostic data-access seam, and a Storybook that both showcases
and verifies every component.

Clone it, point the data seam at your API or DB, and build screens by writing a
repository function + columns — not by re-deriving infrastructure.

The Storybook, with every component and the rules for using it, is published at
<https://fyui001.github.io/next-base/>.

## Stack

- **Next.js 16** (App Router, RSC) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first `@theme`) + **shadcn/ui** on **Base UI** (`base-rhea`
  style, `neutral`)
- Custom **light/dark/system theme** (cookie + no-flash script; no
  `next-themes`)
- **@tanstack/react-table v9** via a generic `DataTable`
- **react-hook-form + zod** for forms
- **Storybook 10** for the catalog, with every story run as a test by
  Storybook's Vitest addon in headless Chromium

## Getting started

Everything runs inside the Docker `app` service (Node, `working_dir: /code`).

```bash
docker compose up -d                 # or: task up
docker compose exec app yarn dev     # or: task dev
```

Open <http://localhost:8080>. The example list screen is at `/users`.

### Common commands

```bash
docker compose exec app yarn lint        # eslint + prettier:check   (task lint)
docker compose exec app yarn typecheck   # tsc --noEmit              (task typecheck)
docker compose exec app yarn build       # next build
docker compose exec app yarn storybook   # Storybook dev on :6006
task test:stories                        # run every story as a test
```

## Project structure

```
app/(app)/layout.tsx                      Wraps the app routes in the AppShell
app/(app)/{module}/page.tsx               Server Component: reads the URL and cookies, calls a repository
components/layout/AppShell.tsx           shadcn Sidebar + header chrome; navConfig.tsx lists nav items
components/page-component/{Module}*.tsx   Client: renders the data it is given; changes the URL
components/{feature}/columns.tsx          ColumnDef[] for DataTable
components/common/DataTable.tsx           Generic table (sticky header, relative widths, fill&scroll)
components/ui/*                            shadcn primitives
repository/{module}Repository.ts          Typed functions; take a DataSource, return typed DTOs
lib/data-source/                          The seam: DataSource interface + in-memory mock
lib/dataSource.ts                         The app's DataSource instance (swap point, server-only)
lib/listQuery.ts                          Reads page / sort / filters / per-page, shared by server and client
hooks/                                    useListUrlState
types/dataTable.ts                        SortState, PaginationState, PageSize, column types
stories/                                  One story per component (+ DataTable, AppShell, form)
```

The `@/*` import alias maps to the repo root (`@/components/ui/button`, …).

## App shell

Routes under `app/(app)/` render inside `AppShell` (the shadcn `Sidebar`, collapsible to icons +
header + a fill main area). The example screens — `/dashboard`, `/users`,
`/settings` — all live there; list pages fill the viewport and scroll
internally. The header shows the page title, derived from the active item in
`components/layout/navConfig.tsx` — edit that file to change the sidebar items,
app name, and per-route titles. Public pages (e.g. the landing `/`) stay
outside the group.

Storybook leads with the composed screens (the `Pages/*` stories render the
real Dashboard / Users / Settings views inside the shell); the raw `ui/*`
primitives are grouped last.

## Theme

Three states — light / dark / system. The root layout reads the cookie
(`next-base-theme-mode`, name in `lib/theme.ts`) and renders the right theme on
the server; a no-flash inline script handles the `system` case before paint. Drop `<ThemeToggle />` anywhere inside the `ThemeProvider`.

Tokens are standard shadcn `neutral` plus `success` / `warning` / `info` and
`table-header`, exposed as Tailwind utilities (`bg-success`, `text-warning`, …).
The main color is one of shadcn's themes, chosen by `COLOR_THEME` in
`lib/color-theme.ts` (default `blue`); the values are in `app/color-themes.css`.

## Foundations

The `Foundations/*` pages in Storybook define the design tokens and the rules
for using them: color roles (with the contrast ratio measured live in light and
dark), type scale, spacing and component heights, radius and elevation, motion,
icons, and breakpoints. Every page is written in Japanese and English; switch
with the language button in the Storybook toolbar.

Color values live in one place, `app/foundations.css`. Screens use the token names.

## Component guidelines

Every component under `UI/*` in Storybook opens with a `Guidelines` page: when
to use it, its kinds and states, do and don't examples, wording, accessibility
and code. Like the Foundations pages, they are written in Japanese and English.

Two components are written in this repository instead of coming from shadcn/ui:

- `Slider` (`components/ui/slider.tsx`): one value or a range, with a label, a
  formatted value, tick marks and a vertical layout. Behavior comes from Base
  UI's Slider.
- `Carousel` (`components/ui/carousel.tsx`): previous/next buttons, position
  dots, several slides per view, looping and a vertical layout. It is built on
  native scrolling with CSS scroll snap and uses no carousel library.

## Screen patterns

The `Patterns/*` pages in Storybook set how screens are built, with a source
for every rule. `Patterns/Forms`: answers are checked on submit only, errors
are listed in an `ErrorSummary` above the form (`components/ui/error-summary.tsx`)
and under each field, optional fields say "(optional)", and the main button
sits at the bottom left and is disabled while saving. `/settings` is the
working example: `components/forms/ExampleForm.tsx` with the zod schema in
`lib/profile.ts`, checked again on the server in `app/(app)/settings/actions.ts`.

`Patterns/States`: an empty area takes an `Empty` in place of the content,
loading shows a skeleton and only after one second, and the error and
not-found pages (`app/(app)/error.tsx`, `app/not-found.tsx`) use the GOV.UK
wording without status codes.

`Patterns/Lists` and `Patterns/Actions`: the search sits under the table title,
a record's details are name and value rows, a reversible action (suspending a
user) offers Undo instead of asking first, and an action that cannot be undone
(deleting a user) asks in a dialog that names it. `/users/[id]` is the working
example.

`Patterns/Wording`: rules for the words on screens, with the date and number
formats that `lib/format.ts` produces (`1 January 2026` in English,
`2026/01/01` in Japanese).

## Adding a component

```bash
docker compose exec app sh -c "npx shadcn@latest add <name>"
docker compose exec app yarn prettier   # generated code is double-quote/semi; reformat to repo style
```

The components are the Base UI variants, so they compose with the `render` prop
instead of `asChild`. `AGENTS.md` lists the differences that matter when writing
screens.

Then add a story under `stories/` (`title: 'UI/<Name>'`). For interaction or
a11y assertions, use a `play` function with helpers from `storybook/test`. Run
`task test:stories` to verify in a real browser.

Then run `node scripts/registry.mjs` so that `registry.json` lists it (CI fails
when it is out of date).

## Using the components in another project

The components are published as a [shadcn registry](https://ui.shadcn.com/docs/registry)
next to the Storybook. Another Next.js project with Tailwind CSS v4 and the
`base-rhea` style takes them with the shadcn CLI.

Add the registry to its `components.json`:

```json
{
  "registries": {
    "@next-base": "https://fyui001.github.io/next-base/r/{name}.json"
  }
}
```

Take the foundations first. They are `app/foundations.css` (the tokens),
`app/color-themes.css` (the main colors) and `lib/fonts.ts`:

```bash
npx shadcn add @next-base/foundations
```

Import `./foundations.css` from `app/globals.css` right after
`@import 'tailwindcss'`, and in the root layout put `fontVariables` from
`lib/fonts.ts` in the `<html>` class and the main color in
`data-color-theme` (`blue`, for example).

Then take any component by its name in Storybook. It brings the files it uses
with it:

```bash
npx shadcn add @next-base/slider @next-base/data-table
```

To take a newer version later, run the same command with `--overwrite`. That
replaces the files, so use them as they are and wrap them rather than editing
them.

The rules in Storybook (Foundations, Patterns and every component's
Guidelines) are also published as Markdown in English, for coding agents:
<https://fyui001.github.io/next-base/rules/index.md>, with
<https://fyui001.github.io/next-base/llms.txt> listing them. To keep a copy in
the project, take the `rules` item. It writes them to `docs/next-base/`:

```bash
npx shadcn add @next-base/rules --overwrite
```

Then point the project's `CLAUDE.md` or `AGENTS.md` at them, for example:
"Build screens with the next-base components and follow
`docs/next-base/index.md`."

## Adding a list screen

The example `/users` screen shows the full flow. To add your own (e.g. `posts`):

1. **Repository** — `repository/postsRepository.ts`: a `Post` type plus
   `listPosts(dataSource, query)` / `getPost(dataSource, id)` that delegate to
   the `DataSource`.
2. **Seed (mock)** — add the collection to `lib/dataSource.ts`:
   `posts: { idField: 'id', records: postSeed }`.
   Export a `ListConfig` next to it (default sort, sortable fields, filter keys).
3. **Columns** — `components/posts/columns.tsx`: `DataTableColumnDef<Post>[]`
   with `meta` (`minWidthPx`, `sticky: 'left'`, `sortingField`, `truncate`,
   `hideable: false`, `defaultHidden`). The column menu is built from these.
4. **Page-component** — `components/page-component/PostsListPage.tsx`: render
   `<DataTable>` with the data it is given, and hand sort, page, filter and
   per-page changes to `useListUrlState`. It changes the URL (and the per-page
   cookie) inside a transition; the server renders the new rows.
5. **Route** — `app/(app)/posts/page.tsx`: a Server Component that reads
   `searchParams` and the per-page cookie with `readListParams` / `parsePerPage`,
   calls the repository and renders the page-component.

## Plugging in a real API or DB

Repositories depend only on the `DataSource` interface
(`list(collection, query)` / `find(collection, id)` / `count(collection, where)`), so the transport is a
single swap point. Implement `DataSource` against your backend:

```ts
// lib/data-source/http.ts
import type { DataSource } from '@/lib/data-source'

export function createHttpDataSource(baseUrl: string): DataSource {
  return {
    async list(collection, query) {
      const res = await fetch(`${baseUrl}/${collection}?` + toParams(query))
      return res.json() // shape: { items, total, page, perPage, lastPage }
    },
    async find(collection, id) {
      const res = await fetch(`${baseUrl}/${collection}/${id}`)
      return res.ok ? res.json() : null
    },
  }
}
```

Then change only `lib/dataSource.ts` to construct it. Repositories, columns,
tables, and pages stay untouched.

## Verification

Component verification is Storybook's Vitest addon: it renders every story in
headless Chromium (via Playwright), once in light mode and once in dark mode,
and runs each story's `play` function and the accessibility checks (axe). An
accessibility violation fails the test. It runs in Docker:

```bash
task test:stories
```

CI runs the same tests on every push and pull request.
