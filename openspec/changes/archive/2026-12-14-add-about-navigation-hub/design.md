# Design

## Context

The app uses React Router with hash-based routes. The route list also defines
transition order, and the header builds its links from a localized array.
Experience, Education/certificates, and Skills currently render as sections
inside About; each section already owns its content and translations.

## Goals / Non-Goals

**Goals:**

- Add dedicated routes for Experience, Education/certificates, and Skills.
- Keep About as a localized profile overview with visible paths to the detail
  pages.
- Preserve existing section content and language switching.
- Keep the expanded navigation usable at desktop, tablet, and mobile widths.

**Non-Goals:**

- Add new career facts or rewrite existing experience and credential content.
- Add dependencies, change the hash-routing strategy, or alter project pages.

## Decisions

- Use `#/experience`, `#/education`, and `#/skills` as dedicated routes rather
  than menu anchors. The hash is owned by React Router, and these destinations
  allow direct navigation and independent page transitions.
- Reuse the current Experience, Education, and Skills section components as the
  bodies of their pages. Promote each page's primary section heading to the
  page-level heading; keep the existing education, certificates, and languages
  subsections under it.
- Keep the About profile introduction and highlights, remove the long-form
  section stack and its table of contents, and add localized cards or links to
  each dedicated page.
- Add the three routes to the shared route list and router configuration, and
  add their localized labels to the existing navigation resources. Preserve
  the current ordering of Home and About, and keep Projects available.
- Retain the existing responsive navigation behavior. Verify the expanded
  desktop menu at tablet widths and adjust the hamburger breakpoint only if
  needed to prevent crowding or overflow.

## Risks / Trade-offs

- The About page will no longer contain the full detail sections → Keep its
  profile summary and clear links to all three detail pages.
- More desktop navigation links may crowd intermediate widths → Validate
  representative desktop and tablet viewports and keep the mobile menu
  keyboard-accessible.

## Migration Plan

No data migration is required. Existing `#/about` links continue to open the
About overview; the detailed sections become available at their new routes and
through the expanded menu. Rollback can restore the previous route composition
and menu entries without changing stored data.
