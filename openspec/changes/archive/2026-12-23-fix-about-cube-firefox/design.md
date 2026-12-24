# Design

## Context

See `proposal.md` for motivation and `specs/decorative-elements/spec.md` for the behavior contract. `DecorShape` renders cube faces as empty spans; shared cube geometry is in `decor.scss`, while the About illustration applies its own stage, perspective, and scale.

## Goals / Non-Goals

**Goals:** Keep the cube's six-face 3D composition reliable in Firefox and other supported browsers, and render six distinct code glyphs within the About cube without exposing decorative content to assistive technology.

**Non-Goals:** Change the illustration's layout, motion preferences, localization, or any other decorative shape.

## Decisions

- Keep the cube as a reusable `DecorShape` variant and add its face content through the existing cube rendering path. This makes the glyphs part of each actual face and preserves the existing `aria-hidden` boundary; a separate overlay would be harder to align with the faces as they rotate.
- Keep browser compatibility fixes in the shared 3D cube styles, and inspect the complete transform chain from About stage through the cube and scene. Use explicit compatible 3D transforms and preserve the perspective/`preserve-3d` relationship where Firefox requires it. Avoid relying on newer CSS color features for essential face visibility; retain clear borders and face contrast if a browser cannot resolve decorative color blending.
- Use six concise programming tokens (for example `{}`, `</>`, `[]`, `JS`, `//`, and `=>`) as static face labels. Keep them non-interactive and hide them with the existing decorative cube from assistive technology.
- Verify the actual About view in Firefox and at a Chromium-based browser, checking both the resting and animated cube plus responsive sizing. Prefer a targeted browser check over changing the general illustration design.

## Risks / Trade-offs

- [A shared cube-style fix can affect other pages using the same variant] → Check all `DecorShape` cube usages and keep any About-only composition rules scoped to the About stage.
- [Glyphs may become hard to read on rotated or shaded faces] → Use compact monospaced labels, consistent sizing, and sufficient foreground contrast on each face.
- [A transform or fallback may appear correct in a static screenshot but fail during rotation] → Inspect more than one animation frame in Firefox and another supported browser.
