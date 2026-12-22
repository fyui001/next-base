# Changelog

What changed in the parts that other projects take from next-base: the
registry items, the foundations and the rules. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the version
follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html). While the
version starts with 0, a change that needs code in a project to change raises
the minor version, and any other change raises the patch version.

To take a version, run `npx shadcn add @next-base/<item> --overwrite` for each
item it lists. The way to add the registry is in the README.

## [Unreleased]

## [0.2.0] - 2026-12-22

Every story is now checked for accessibility violations in light and dark
mode, and these changes fix what the check found.

Take `foundations` together with `button` or `badge`: their `link` variant
uses the new `link` color.

### Added

- `foundations`: a `link` color for link text (`text-link`). It is the
  primary color in light mode and the primary color mixed half with white in
  dark mode, where the primary color as text was 2.24:1 on the background.
- `table`: `containerProps` on `Table`, spread onto the scroll container.
- `data-table`: the table's scroll container takes the keyboard focus and is
  named by `title`, or by the new `labels.table` (default `Table`).
- `tag-input`: the list of suggestions is named by the new
  `labels.suggestions` (default `Suggestions`).

### Changed

- `foundations`: the light-mode `destructive` color is darker (Tailwind
  red-700, `oklch(0.505 0.213 27.518)`), so that red text on the soft red
  backgrounds reaches 4.5:1.
- `button`, `badge`: the `link` variant uses `text-link` instead of
  `text-primary`.
- `empty`, `item`, `field`, `page-not-found`: links turn `text-link` on hover
  instead of `text-primary`.
- `calendar`: a day's accessible name is the full date from
  `Intl.DateTimeFormat` ("Sunday, November 29, 2026" in `en-US`, with
  "Today" and "selected" added), so that it contains the number shown on the
  button instead of "29th". A
  locale with its own `labelDayButton`, such as `ja`, keeps it.
- `attachment`: the error description is full-strength `text-destructive`.
  `AttachmentGroup` shows a focus ring when it is given `tabIndex`.
- `slider`: a disabled slider sets `aria-disabled` on its root.
- `tag-input`: the list of suggestions does not open when there are no
  suggestions.
- `carousel`: `CarouselMarkers` is a `div` with `role="group"` instead of a
  `nav`, and its props are those of a `div`.

## [0.1.0] - 2026-12-21

The first version published as a registry, with the Storybook at
<https://fyui001.github.io/next-base/> and the rules as Markdown.

### Added

- The `foundations` item: the tokens (`app/foundations.css`), the main colors
  (`app/color-themes.css`) and the fonts (`lib/fonts.ts`).
- Every component in `components/ui`, the shadcn ones on Base UI with the
  `base-rhea` look and the ones next-base writes itself.
- `data-table`, the state pages, `lib/format.ts`, `hooks/useListUrlState.ts`
  and `lib/listQuery.ts`.
- The `rules` item, which copies the rules into `docs/next-base/`.

[Unreleased]: https://github.com/fyui001/next-base/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/fyui001/next-base/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/fyui001/next-base/releases/tag/v0.1.0
