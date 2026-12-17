# Design

## Context

See `proposal.md` for motivation and `specs/single-screen-layout/spec.md` for the responsive behavior and scroll requirements. The app shell currently follows normal document flow. Home, About, Projects, and Skills each have page-specific styling; the terminal illustration, About cube, project media, and skill category spacing are the largest opportunities to reduce visual height on small screens.

## Goals / Non-Goals

**Goals:**

- Make page elements use the available viewport width and height more efficiently.
- Reduce or hide decorative illustrations before removing essential content or controls, especially on mobile screens.
- Keep all page content reachable through ordinary browser scrolling when it does not fit.
- Preserve keyboard interaction, accessible focus, and existing routes and data.

**Non-Goals:**

- Do not guarantee zero scrolling on any page or viewport size.
- Do not add a route-specific scroll lock, fixed-height page shell, or clipping rule that prevents reaching content.
- Do not constrain Experience or Education pages as part of this change.
- Do not remove profile, project, or skill data or add dependencies.

## Decisions

- **Use page-level responsive styling while keeping the shared app shell in natural flow.** Adjust each page's grids, spacing, typography, and media sizing with width- and height-aware CSS. Avoid route flags and fixed viewport heights in `App.tsx` or global shell styles; those approaches could disable scrolling and unexpectedly affect unrelated routes.
- **Let decorative content yield space first.** On mobile and short viewports, reduce or hide the Home terminal and ornaments, the About cube, project imagery, and ornamental dividers before compacting essential copy or controls. Existing illustrations remain unchanged at larger sizes when space allows.
- **Keep content data and actions available.** Compact card arrangement and spacing without deleting project summaries, contribution details, repository/demo actions, skill names, evidence labels, or About navigation. If elements still exceed the viewport, normal page scrolling exposes them.
- **Preserve native page overflow.** Do not apply `overflow: hidden` or fixed-height clipping to the document or a route's page container as a way to suppress scrolling. Internal dialog scrolling remains allowed for galleries and skill/document panels.
- **Validate multiple dimensions and languages.** Inspect representative mobile, tablet, and desktop viewports in Spanish and English; check text wrapping, horizontal overflow, visibility of primary actions, natural scroll reachability, and keyboard focus.

## Risks / Trade-offs

- [Compact content can become crowded] → Reduce decoration and whitespace first; keep text readable and controls usable.
- [Hiding decoration can reduce visual richness] → Restrict reduction to narrow or short viewports and preserve the full presentation when space allows.
- [Some content will still exceed very short viewports] → Keep ordinary page scrolling enabled so nothing essential becomes unreachable.

## Migration Plan

No data migration is needed. Tune page styles, verify that the shared shell still scrolls normally, and revert individual responsive rules if they clip content or reduce readability.
