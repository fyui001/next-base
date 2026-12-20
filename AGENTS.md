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
- **Theme**: custom light/dark/system (cookie + proxy header + no-flash
  inline script). No `next-themes`.
- **Components**: shadcn/ui set, built on Base UI (`@base-ui/react`) + lucide
  icons. No Radix.
- **Table**: `@tanstack/react-table` v9 via a generic `DataTable`.
- **Forms**: react-hook-form + zod + `@hookform/resolvers` (shadcn `field` with react-hook-form's `Controller`).
- **Catalog & verification**: Storybook 10 (`@storybook/nextjs`, `addon-a11y`)
  verified with `@storybook/test-runner` (Playwright-powered).

## Architecture

Layered, top to bottom:

```
app/{module}/page.tsx                      Server Component: calls a repository, passes initial data
components/page-component/{Module}*.tsx    Client: URL/list state, per-page persistence, refetch
components/{feature}/*.tsx                  Client: ColumnDef[] -> DataTable; feature-specific UI
components/common/DataTable.tsx            Generic table (sticky header, relative widths, fill&scroll)
components/ui/*                            shadcn primitives
repository/{module}Repository.ts           Typed functions; take a DataSource, return typed DTOs
lib/data-source/                           The seam: DataSource interface + in-memory mock impl
hooks/                                     useListUrlState, usePerPageLocalStorage
```

**Data-access seam**: repositories never talk to a transport directly — they
take a `DataSource`. The default implementation is in-memory/mock. A real
`http`/`db` implementation can drop in by changing only `lib/data-source` wiring,
without touching repository signatures or UI.

**Naming / conventions**:

- Import alias: `@/*` maps to the repo root (`@/lib/utils`, `@/components/ui/...`).
- Prettier: single quotes, no semicolons. Run `yarn prettier` after any
  `shadcn add` (generated code uses double-quote/semi and will fail lint).
- `shadcn add` and `shadcn init --reinstall` overwrite files in `components/ui`.
  These carry local changes that must be put back afterwards:
  `table.tsx` (`containerClassName`), `sonner.tsx` (reads the theme from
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
  `command.tsx` (the dialog's title sits inside the popup) and `checkbox.tsx`
  (a minus icon and a filled box when `indeterminate`).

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
  `data-invalid` on `Field` and `aria-invalid` on the control. See
  `components/forms/ExampleForm.tsx`.

**Components the repository writes itself** live in `components/ui` next to
the shadcn ones and are not overwritten by `shadcn add`: `slider.tsx` (look on
top of Base UI's Slider) and `carousel.tsx` (native scrolling with CSS scroll
snap, no library). A component of this kind is done when it has:

- stories for every kind and state, in light and dark;
- a `play` test that operates it with the keyboard;
- a `Guidelines` story (`stories/ui/guides/<Name>Guide.tsx`) in the shape of
  the other guideline pages, in Japanese and English;
- no layout break at a phone width;
- only tokens from the Foundations pages for color, size and motion, with
  motion behind `motion-safe:`.

Words a component speaks or shows by default are English; it takes them as
props (`labels` on `Carousel`, `thumbLabels` on `SliderControl`, `closeLabel`
on `DialogContent`) so that a screen can pass its own language.

**Foundations** (color roles, type, spacing, radius and elevation, motion,
icons, breakpoints) are documented under `Foundations/*` in Storybook, with the
rules for each. Follow them when writing screens:

- Color values are defined only in `app/globals.css`. Screen code uses the
  token names (`bg-primary`, `text-muted-foreground`), never a raw value.
- Sizes, spacing, radii and durations come from the scales on those pages; no
  arbitrary values such as `text-[13px]` or `p-[13px]`.
- The pages are stories in `stories/foundations/`, written with the helpers in
  `stories/docs/DocKit.tsx`. Every text is given in Japanese and English
  (`{ ja, en }`); the Storybook toolbar switches the language.

## CI Commands

All commands run inside the Docker `app` service.

```bash
docker compose exec app yarn lint        # eslint + prettier:check
docker compose exec app yarn typecheck   # tsc --noEmit
docker compose exec app yarn build       # next build
```

Component verification (Playwright-powered, via the Storybook test-runner):

```bash
task test:stories                        # build-storybook + serve + test-storybook
```

GitHub Actions runs `lint`, `typecheck` and `stories` (build Storybook, then the
test-runner) on push/PR to `master`.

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
   button, theme infra, Storybook + test-runner green (gate).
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
   a slider and a carousel (those two are done).
8. Screen patterns (list, form, empty/loading/error) and wording rules.
9. Enforcement in CI — a11y as errors, visual comparison, token lint.
10. Distribution — a public Storybook, a shadcn registry, agent-facing docs.
