# Design

## Context

See `proposal.md` for motivation and `specs/decorative-elements/spec.md` for
the behavior contract. The project already uses React, TypeScript, SCSS, and
semantic CSS variables for light and dark themes. Home has its own dotted
background and floating hero cards, About has a custom CSS 3D cube, and
Projects has dotted generated covers. Directional route transitions transform
`.app__content`; the carousel also has functional dot buttons. There is no
existing `ScoreDots` component or skill score data.

## Goals / Non-Goals

**Goals:**

- Establish a small set of typed, composable decoration primitives that use
  the existing theme and responsive conventions.
- Add scroll-driven depth to decorative background layers without moving
  content or changing page interactions.
- Apply the shared components to Home, About, Projects, and project cards.
- Keep all decorative marks, including `ScoreDots`, semantically neutral.

**Non-Goals:**

- Changing copy, navigation, project data, skill evidence, or adding ratings.
- Replacing the carousel's accessible, interactive pagination dots.
- Adding a new graphics or animation dependency.
- Applying transforms to the route-transition container or to modal/FAB
  portals.

## Decisions

### Use focused components with typed visual variants

Add a `src/components/decor/` module with focused components for code symbols,
section dividers, figures, decorative backgrounds, and `ScoreDots`. Use
discriminated TypeScript variant options, size presets, semantic color tokens,
and an animation toggle; resolve colors through the existing CSS variables.
This keeps usage explicit and theme-aware instead of adding a catch-all
decoration API or arbitrary inline styling.

The figure component will cover both flat forms and lightweight 3D forms.
Prefer CSS transforms and CSS/SVG geometry over a 3D runtime: the portfolio
needs small decorative shapes, not a scene renderer, and its current bundle
has no 3D dependency.

### Keep scroll parallax local to the decorative background

The background component owns its scroll response. When enabled and motion is
allowed, it will use a passive scroll listener with a single
`requestAnimationFrame` update to adjust only a decorative CSS custom
property. It will remove the listener and cancel pending work on unmount.
Content layout and page scroll remain native; no scroll position is stored in
React state.

This approach is preferred over a continuous animation loop or a CSS
scroll-timeline dependency because it responds only to actual scrolling and
can be disabled cleanly for reduced motion.

### Scope layers inside their page or card

Decorative backgrounds and card details will be positioned within their
existing visual containers, use non-interactive hit testing, and remain
outside `.app__content` transforms. Home's existing dotted grid and About's
custom cube are candidates to migrate to shared primitives rather than
duplicating the new visual language. Existing page content, route transitions,
carousel controls, modal portals, and FAB behavior remain unchanged.

The new `ScoreDots` is a static ornamental pattern with no score/value props
and no data connection. Use it as a non-interactive card detail; keep the
carousel's current dots as buttons with their existing navigation behavior.

### Apply responsive and motion preferences centrally

Use the established page breakpoints to scale or omit complex 3D forms on
mobile while retaining lightweight symbols and separators. A reduced-motion
preference disables rotation, float animations, and scroll parallax; the
static decorative state remains visible.

All decoration wrappers are hidden from assistive technology and do not
capture pointer or keyboard input. They use theme tokens so the same motifs
adapt to both `data-theme` values.

## Risks / Trade-offs

- **Scroll updates can add work on long pages** → Limit updates to one
  requestAnimationFrame per scroll frame, update only a CSS property, and
  avoid listeners when parallax is disabled or reduced motion is requested.
- **3D figures can crowd small screens or cost more to paint** → Scale or hide
  them at the existing mobile breakpoints and keep the number of animated
  elements small.
- **Decorative marks could be mistaken for content or controls** → Apply
  `aria-hidden`, non-interactive pointer behavior, and use no numeric values
  for `ScoreDots`.
- **New decoration could clash with existing hero styling** → Migrate or
  replace existing dotted and floating treatments selectively; do not stack
  duplicate patterns.

## Migration Plan

1. Add the typed decoration components and shared theme-aware styles.
2. Replace or reuse the existing Home and About visual treatments, then apply
   separators and card details to About and Projects.
3. Verify both themes, mobile layout, reduced-motion behavior, keyboard access
   to existing controls, and route transitions.

Rollback requires removing the new component imports and restoring the
page-specific decoration markup and styles; no data or route migration is
required.
