# next-base

A general-purpose Next.js development base: an opinionated starting point with a
shadcn/ui design system, a light/dark/system theme, a generic data-table, a
provider-agnostic data-access seam, and a Storybook that both showcases and
verifies every component.

Clone it, point the data seam at your API or DB, and build screens by writing a
repository function + columns — not by re-deriving infrastructure.

## Tech Stack

- **Framework**: Next.js 16 (App Router, RSC), React 19, TypeScript (strict).
- **Styling**: Tailwind CSS v4 (CSS-first `@theme`), shadcn/ui (`base-rhea` style:
  Base UI primitives with the Rhea look, `neutral` base color, CSS variables,
  Inter for Latin and LINE Seed JP for Japanese via `next/font`, defined in
  `lib/fonts.ts`).
- **Theme**: custom light/dark/system (the root layout reads the cookie named
  in `lib/theme.ts`, plus a no-flash inline script for `system`). No
  `next-themes`. The main color is one constant, `COLOR_THEME` in
  `lib/color-theme.ts`.
- **Components**: shadcn/ui set, built on Base UI (`@base-ui/react`) + lucide
  icons. No Radix.
- **Table**: `@tanstack/react-table` v9 via a generic `DataTable`.
- **Forms**: react-hook-form + zod + `@hookform/resolvers` (shadcn `field` with react-hook-form's `Controller`).
- **Catalog & verification**: Storybook 10 (`@storybook/nextjs-vite`,
  `addon-a11y`); every story runs as a test with `@storybook/addon-vitest` in
  headless Chromium (`vitest.config.ts`).

## Architecture

Layered, top to bottom:

```
app/(app)/{module}/page.tsx                Server Component: reads the URL and cookies, calls a repository
components/page-component/{Module}*.tsx    Client: renders the data it is given; changes the URL
components/{feature}/*.tsx                  ColumnDef[] for DataTable; feature-specific UI
components/common/DataTable.tsx            Generic table (sticky header, relative widths, fill&scroll)
components/ui/*                            shadcn primitives
repository/{module}Repository.ts           Typed functions; take a DataSource, return typed DTOs
lib/data-source/                           The seam: DataSource interface + in-memory mock impl
lib/dataSource.ts                          The app's DataSource instance; imports `server-only`
lib/listQuery.ts                           Reads page / sort / filters / per-page; shared by server and client
hooks/                                     useListUrlState
```

**Data-access seam**: repositories never talk to a transport directly — they
take a `DataSource`. The default implementation is in-memory/mock. A real
`http`/`db` implementation can drop in by changing only `lib/data-source` wiring,
without touching repository signatures or UI.

**Lists are rendered on the server.** The page reads `searchParams` and the
per-page cookie, calls the repository, and passes one page of rows to the
client component. The client never imports `lib/dataSource` (it is marked
`server-only`, so the build fails if it does); it changes the URL through
`useListUrlState`, which runs the navigation in a transition and exposes
`pending` for the table's loading state. Text inputs that filter the list wait
before changing the URL. Settings the server needs to render the first paint
(theme, sidebar collapsed, per-page) live in cookies, not `localStorage`.

**Naming / conventions**:

- Import alias: `@/*` maps to the repo root (`@/lib/utils`, `@/components/ui/...`).
- Prettier: single quotes, no semicolons. Run `yarn prettier` after any
  `shadcn add` (generated code uses double-quote/semi and will fail lint).
- `shadcn add` and `shadcn init --reinstall` overwrite files in `components/ui`.
  These carry local changes that must be put back afterwards:
  `table.tsx` (`containerClassName`, `containerProps`), `sonner.tsx` (reads the theme from
  `components/theme/ThemeProvider`, not `next-themes`), and the form controls
  `input.tsx`, `input-group.tsx`, `select.tsx`, `textarea.tsx`, `checkbox.tsx`
  and `radio-group.tsx` (`border-control-border` instead of
  `border-transparent`, so their outline meets 3:1 contrast), and `button.tsx`
  (wider horizontal padding: `px-4` at the default size, `px-5` at `lg`).
  `checkbox.tsx`, `radio-group.tsx` and `label.tsx` also use `data-disabled:`
  where the generated code has `disabled:`.
  Behavior fixes that also live in these files: `alert-dialog.tsx`
  (`AlertDialogAction` closes the dialog), `tabs.tsx` (passes `orientation` to
  Base UI; the panel shows a focus ring), `skeleton.tsx`
  (`motion-safe:animate-pulse`), `dialog.tsx` and `sheet.tsx` (`closeLabel`),
  and `checkbox.tsx` (a minus icon and a filled box when `indeterminate`).
  Fixes made after the second batch of components was added:
  `pagination.tsx` (page links are plain links, `aria-disabled` fades them),
  `toggle-group.tsx` (passes `orientation`), `accordion.tsx` (focus ring,
  `data-disabled:`), `alert.tsx` (full-strength destructive description),
  `native-select.tsx` (`border-control-border`), `spinner.tsx`,
  `progress.tsx` and `accordion.tsx` (motion behind `motion-safe:`),
  `resizable.tsx` (sizes from className), `combobox.tsx` (`clearLabel`,
  `triggerLabel`, `removeLabel`), `calendar.tsx` (the day button's ref),
  `sidebar.tsx` (`label`, `labels`, reads the cookie name from `lib/sidebar.ts` so the server can read it too, writes the cookie through `lib/cookie.ts`), `code-block.tsx`, `message-scroller.tsx`
  and `questionnaire.tsx` (words as props), `field.tsx` (only the label turns
  red when invalid; `FieldError` is not a live region, the form's
  `ErrorSummary` takes focus instead), `empty.tsx` (`EmptyTitle` is a heading), `item.tsx`
  (no dead `line-clamp-1`) and `hooks/use-mobile.ts` (`useSyncExternalStore`).
  Fixes made for the accessibility check: link text is `text-link` instead of
  `text-primary` in `button.tsx` and `badge.tsx` (the `link` variant) and in
  `empty.tsx`, `item.tsx` and `field.tsx` (`[&>a:hover]:`), `calendar.tsx`
  names each day with `Intl.DateTimeFormat` (`labelDayButton`), and
  `attachment.tsx` has a full-strength error description and a focus ring on
  `AttachmentGroup`.
  `command.tsx` is not the shadcn one: shadcn's uses `cmdk`, which pulls in
  Radix, so the repository writes it on Base UI's `Autocomplete` (`inline`,
  always open). Do not `shadcn add command` over it.

**Working with Base UI components**:

- Compose with the `render` prop, not `asChild`:
  `<DropdownMenuTrigger render={<Button variant="outline" />}>…`.
- A `Button` rendered as something other than a `<button>` (a `Link`, for
  example) also takes `nativeButton={false}`.
- `DropdownMenuLabel` goes inside a `DropdownMenuGroup`. Outside a group it
  throws when the menu opens, and the type checker does not catch it.
- Menu items take `onClick`, not `onSelect`. Base UI has no `onSelect` on menu
  items; the handler is silently never called. Checkbox items stay open on
  click by default, so they need no `preventDefault`.
- Base UI marks a disabled checkbox, radio or switch with `data-disabled`, not
  the `disabled` attribute. Style it with `data-disabled:`, not `disabled:`.
- `Select` shows the raw value in its trigger unless it is given
  `items={[{ value, label }]}`.
- `AlertDialogAction` and `AlertDialogCancel` both close the dialog. Put the
  work in `onClick`.
- `DialogContent` and `SheetContent` take `closeLabel` for the spoken name of
  the close button (default `Close`). Pass the screen's language.
- Overlays (dialog, sheet, tabs panels) animate in. In a `play` function wrap
  visibility assertions in `waitFor`.
- Forms use `Field`, `FieldLabel`, `FieldDescription` and `FieldError` from
  `components/ui/field` inside react-hook-form's `Controller`; set
  `data-invalid` on `Field` and `aria-invalid` on the control, and point
  `aria-describedby` at the error only while it is shown. Forms are checked on
  submit only (`noValidate`, no `required`), show an `ErrorSummary` keyed by
  the submit count, and mark optional fields "(optional)". The rules, with
  their sources, are the `Patterns/Forms` page. See
  `components/forms/ExampleForm.tsx`, `lib/profile.ts` (the zod schema shared
  with the server) and `app/(app)/settings/actions.ts` (the server action).
- Empty, loading and error states follow the `Patterns/States` page. Pass an
  `Empty` in `DataTable`'s `empty` (a search with no results suggests changing
  it). `DataTable` turns its cells into skeletons one second after `loading`
  becomes true; anything else that shows a loading indicator wraps it in
  `animate-appear-after-1s` (defined in `app/foundations.css`) so that loads under
  a second show nothing. `app/(app)/error.tsx` shows `ServiceProblem` and
  `app/not-found.tsx` shows `PageNotFound` (`components/states/`), with the
  GOV.UK wording.
- Lists and detail screens follow `Patterns/Lists`: the search goes in
  `DataTable`'s `toolbar` (under the title, on the left), and one record's
  details are a `dl` of name and value rows (`UserDetailPage`). Actions follow
  `Patterns/Actions`: a reversible action runs at once and its toast offers
  Undo and stays until closed (`duration: Infinity`, `closeButton`); an action
  that cannot be undone asks first in an `AlertDialog` whose title and button
  name it. Writes go through `DataSource.update` and `DataSource.remove`, and
  the server actions are in `app/(app)/users/actions.ts`. A server action is
  a public endpoint: next-base has no sign-in, so these check only their
  input. A project that adds sign-in checks the caller's permission at the
  top of every server action that changes data.
- A `loading.tsx` wraps every route below it in a Suspense boundary, and a
  `notFound()` streamed inside one answers 200 instead of 404. Keep a list's
  `loading.tsx` in a route group with the list page
  (`app/(app)/users/(list)/`) so that it does not wrap `/users/[id]`.
- Words on screens follow `Patterns/Wording` (SmartHR for Japanese; GOV.UK,
  Carbon and NN/g for English): buttons say what they do, sentence case in
  English, no space around digits and English words in Japanese. Dates,
  ranges, numbers and times go through `lib/format.ts` (`formatDate`,
  `formatDateRange`, `formatNumber`, `formatTime`), never a raw ISO string.
- Every story is a test twice, in light and dark (`vitest.config.ts` sets the
  `theme` global per project), and an accessibility violation fails it
  (`a11y: { test: 'error' }` in `.storybook/preview.tsx`). Fix the markup
  rather than turning a rule off. `.storybook/a11y.ts` narrows two axe rules,
  and a story that sets its own `a11y.config.rules` spreads `a11yRules` first:
  `aria-hidden-focus` skips Base UI's focus guards and what Base UI hides while
  a popup is open (`data-base-ui-inert`), and `label-content-name-mismatch`
  skips an open tree item, whose children's text is not its own name.
- Link text uses `text-link`, never `text-primary`: `primary` is a surface
  color and too dark to read as text in dark mode. `--link` is the primary
  color in light mode and the primary color mixed half with white in dark mode.
- A scroll area with nothing focusable inside needs `tabIndex={0}`, a role and
  a name so that the keyboard can scroll it. `DataTable` does this for its
  table (named by `title`, or `labels.table`).
- Name a combobox's list of options with `aria-label` on `ComboboxList`, the
  same name as the field's label. Base UI does not name it.
- A screen with two calendars passes each a different `labels.labelNav`, so
  that their month navigation landmarks differ.
- Storybook's preview page ships `<base target="_parent">`, which would open
  every link in a story in the whole Storybook window. `.storybook/preview.tsx`
  sets it to `_self`, so a placeholder `#` link stays inside the story.

**The registry**: `registry.json` lists every file under `components/ui`, the
shared pieces (`DataTable`, the state pages, `lib/format.ts`,
`hooks/useListUrlState.ts`, `lib/listQuery.ts`), everything they import, and a
`foundations` item (`app/foundations.css`, `app/color-themes.css`,
`lib/fonts.ts`). It is generated from the imports by `node scripts/registry.mjs`;
never edit it by hand. Imports between these files use `@/`, not relative
paths. `lib/color-theme.ts` is each project's own choice and is not
distributed. The `Pages` workflow builds the items into
https://fyui001.github.io/next-base/r/, and the `registry` CI job installs every
item into an empty Next.js project and builds it
(`scripts/check-registry-install.sh`).

**Components the repository writes itself** live in `components/ui` next to
the shadcn ones and are not overwritten by `shadcn add`. They are `slider.tsx`
(look on top of Base UI's Slider) and `carousel.tsx` (native scrolling with CSS
scroll snap, no library). `number-field.tsx` puts the look on top of Base UI's NumberField.
`file-upload.tsx` wraps a hidden `<input type="file">` in a label and takes
dropped files. `tag-input.tsx` is Base UI's Combobox in multiple mode with free
text. `stepper.tsx` is an `<ol>` of steps that become buttons with
`onStepChange`. `time-picker.tsx` has hour and minute spinbuttons on a 24-hour
clock. `tree.tsx` is a tree with one tab stop and arrow keys.
`error-summary.tsx` lists a submitted form's errors above it, links each to
its field and takes focus when it appears (Alert underneath). A component of
this kind is done when it has:

- stories for every kind and state, in light and dark;
- a `play` test that operates it with the keyboard;
- a `Guidelines` story (`stories/ui/guides/<Name>Guide.tsx`) in the shape of
  the other guideline pages, in Japanese and English;
- no layout break at a phone width;
- only tokens from the Foundations pages for color, size and motion, with
  motion behind `motion-safe:`.

Words a component speaks or shows by default are English; it takes them as
props (`labels` on `Carousel` and `DataTable`, `thumbLabels` on
`SliderControl`, `closeLabel` on `DialogContent`, `labels` on `ThemeToggle`) so
that a screen can pass its own language.

**Foundations** (color roles, type, spacing, radius and elevation, motion,
icons, breakpoints) are documented under `Foundations/*` in Storybook, with the
rules for each. Follow them when writing screens:

- `--font-weight-medium` is 501, not 500: LINE Seed JP has no 500 face and a
  weight above 500 falls to the next heavier one, so Japanese text gets the 700
  face while Inter, a variable font, stays visually at 500.
- Color values are defined only in `app/foundations.css` and
  `app/color-themes.css` (`app/globals.css` only imports Tailwind and
  `foundations.css`). Screen code uses the token names (`bg-primary`,
  `text-muted-foreground`), never a raw value.
- The main color (`primary`, `secondary`, `sidebar-primary` and their text
  colors) is chosen by `COLOR_THEME` in `lib/color-theme.ts` (default `blue`); the
  root layout puts it on `<html data-color-theme>`. `app/color-themes.css`
  holds shadcn's theme values as shadcn generates them for `base-rhea` on
  `neutral`; the chart colors are not taken from the theme.
- Sizes, spacing, radii and durations come from the scales on those pages; no
  arbitrary values such as `text-[13px]` or `p-[13px]`.
- The rules are also published as Markdown in English at
  https://fyui001.github.io/next-base/rules/index.md, and the registry item
  `rules` copies them into another project's `docs/next-base/`.
  `scripts/agent-rules.mjs` builds them from the built Storybook: it reads only
  the elements DocKit marks with `data-doc` (headings, `Note`, `Rules`,
  `SourcedRules`, `DocTable`, `Example` captions and `Code`), so prose written
  outside those helpers does not reach the Markdown. The pages it reads are the
  `Foundations/*` and `Patterns/*` stories and every `Guidelines` story
  (`scripts/rule-pages.mjs`).
- The pages are stories in `stories/foundations/`, written with the helpers in
  `stories/docs/DocKit.tsx`. Every text is given in Japanese and English
  (`{ ja, en }`); the Storybook toolbar switches the language.

## Contributing and changes

The steps for adding, changing and updating components, the checks before a
pull request, and how to release a version are in `CONTRIBUTING.md`. A change
to a registry item, the foundations or a published rules page gets a line in
`CHANGELOG.md`.

## CI Commands

All commands run inside the Docker `app` service.

```bash
docker compose exec app yarn lint        # eslint + prettier:check
docker compose exec app yarn typecheck   # tsc --noEmit
docker compose exec app yarn build       # next build
```

Component verification (every story as a Vitest test in headless Chromium):

```bash
task test:stories                        # yarn test-storybook in the Playwright image
```

The `Pages` workflow builds Storybook on every push to `master` and publishes
it at https://fyui001.github.io/next-base/.

GitHub Actions runs `lint`, `typecheck` and `stories` (`yarn test-storybook`)
on push/PR to `master`.

## Docker Config

- Compose service: `app` (built from the `base` stage of the `Dockerfile`:
  `node:26.15.1-slim` plus Yarn 1, `working_dir: /code`, repo mounted at `/code`).
- Dev server published at **http://localhost:8080** (`8080 -> 3000`).
- Run everything through the container, e.g. `docker compose exec app yarn dev`.
- `task` shortcuts: `task up`, `task dev`, `task lint`, `task typecheck`,
  `task test:stories`.

## UI Hostname

http://localhost:8080

## Implementation Phases

0. Walking skeleton — Docker/tsconfig pre-flight, Tailwind v4 + tokens, shadcn +
   button, theme infra, Storybook + its tests green (gate).
1. Component breadth — form controls, data display, overlays + menus (each with
   stories).
2. Layer structure + generic DataTable + an example `/users` list page proving
   the full stack end-to-end.
3. Form (react-hook-form + zod) example + conventions doc.

The design-system work continues in this order:

4. Move the primitives to Base UI and the Rhea style (done).
5. Foundations — color roles, type, spacing, radius, elevation, motion, icons,
   breakpoints — defined as tokens and documented in Storybook (done).
6. Usage guidelines for every component, in Japanese and English (done).
7. Components the repository builds itself on Base UI primitives, starting with
   a slider and a carousel (done).
8. Screen patterns (list, form, empty/loading/error) and wording rules (done).
9. Enforcement in CI — a11y as errors in light and dark, a changelog and the contributing steps (done).
10. Distribution — a public Storybook, a shadcn registry, agent-facing docs (done).
