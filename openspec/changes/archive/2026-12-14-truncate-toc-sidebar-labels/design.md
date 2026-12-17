# Design

## Context

See `proposal.md` for the motivation and `specs/table-of-contents/spec.md` for
the behavior contract. The About page places the desktop index in a 210px grid
column, while `.toc-desktop` currently uses `width: max-content` with a
500px maximum. `TocContent` renders the labels for both that sidebar and the
mobile modal. It reads heading text from the rendered page, so labels already
follow the active i18next locale. There is no reusable tooltip component.

The desktop index and its inner navigation have vertical scrolling. Any
horizontal clipping must preserve that scrolling.

## Goals / Non-Goals

**Goals:**

- Constrain desktop and mobile index labels to the width of their current
  container.
- Keep parent labels and nested certificate labels readable and reveal their
  complete text without changing the index layout.
- Reuse the current heading text and shared contents component.

**Non-Goals:**

- Change the About grid, sidebar/modal dimensions, colors, active styling,
  heading content, navigation, scroll tracking, or parent expansion behavior.
- Add translation keys, dependencies, or a new tooltip component.

## Decisions

### Constrain the shared label rows

Wrap both parent and child heading text in a label `span`. Each span will use
`flex: 1` and `min-width: 0`; apply single-line ellipsis styles to the span.
Give the corresponding index item and its width-constraining ancestors
`min-width: 0` and clip horizontal overflow so long text cannot enlarge the
sidebar or escape the mobile panel. Constrain the desktop index to its parent
column instead of its intrinsic `max-content` width. Keep the existing mobile
panel sizing.

Do not set both overflow axes to `hidden` on a scrolling index container.
Retain its vertical `overflow-y: auto` behavior and clip only horizontal
overflow there; use full `overflow: hidden` on label rows and non-scrolling
wrappers where it does not interfere with scrolling.

### Reuse translated headings for the tooltip

Set the complete heading as the link's `title`; this supplies the native
hover tooltip without duplicating text in locale files. Since a native title
is not reliably shown on keyboard focus, expose the same value as a
non-layout-shifting visual tooltip on `:focus-visible`. Style that focus
tooltip with existing theme tokens and keep it within the index panel so
truncation does not clip it. The full label remains in the link's text for
assistive technology.

### Preserve index interactions

Keep the existing anchor targets, click handlers, active classes,
`aria-expanded` state, and heading observer unchanged. The label span and CSS
must not intercept pointer or keyboard events.

An unconstrained `max-content` width is rejected because it reproduces the
overlap. Hiding overflow on the entire scrolling navigation is also rejected
because it would remove vertical access to longer indexes.

## Risks / Trade-offs

- **A focus tooltip could be clipped by an overflow boundary** → Position it
  within the available index panel and verify long labels at desktop and
  mobile widths.
- **The desktop intrinsic width could still exceed the grid column** → Set
  the index width from its parent and check that the About content column
  remains unchanged.
