# Proposal

## Why

The Home, About, and Projects pages rely mostly on their existing content and
layout for visual identity, so section boundaries and project cards lack a
consistent developer-focused decorative language. A small, reusable set of
theme-aware decorations can add visual cohesion without changing portfolio
content or adding a heavyweight graphics dependency.

## What Changes

- Add typed reusable decorations under `src/components/decor/` for code
  symbols, section dividers, 2D shapes, CSS 3D figures, decorative backgrounds,
  and ornamental `ScoreDots`.
- Support configurable variants, size, color, and animation while using the
  existing theme variables and keeping decorative content out of the
  translation system.
- Apply the decorations to the Home hero, About and Projects section headings
  and separators, and project cards.
- Add subtle scroll-driven parallax to decorative background layers; disable
  motion when reduced motion is requested and reduce or hide 3D figures on
  mobile.
- Keep decorations hidden from assistive technology and prevent them from
  intercepting input or affecting route transitions, modals, and the FAB.
- Keep `ScoreDots` purely ornamental; it must not imply a rating or introduce
  skill/project scores.

## Capabilities

### New Capabilities

- `decorative-elements`: reusable, accessible, theme-aware decorative
  components and their application across portfolio pages.

### Modified Capabilities

None. The existing `project-showcase` requirements cover project content,
media, and links; this change adds visual decoration without changing those
behaviors.

## Impact

- New components and styles in `src/components/decor/`.
- Visual integration in the Home, About, and Projects pages, including
  project-card styling and existing page-specific SCSS.
- No new runtime dependency, translated copy, route, or data-model change.
