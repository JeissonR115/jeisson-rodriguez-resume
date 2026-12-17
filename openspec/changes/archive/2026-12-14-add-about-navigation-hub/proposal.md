# Proposal

## Why

The primary menu exposes only Home, About, and Projects, while Experience,
Education/certificates, and Skills are nested inside one long About page. A
useful About landing page and direct destinations for those sections will make
the portfolio easier to scan without leaving the landing page empty.

## What Changes

- Expand the primary navigation with direct routes for Experience,
  Education/certificates, and Skills.
- Turn About into a concise profile overview with clear links to those sections.
- Give each existing section a dedicated page while preserving its current
  content, translations, and responsive behavior.
- Keep the navigation labels and About-page links localized in Spanish and
  English.

## Capabilities

### New Capabilities

- `portfolio-navigation`: Primary navigation, dedicated section destinations,
  and the About overview hub.

### Modified Capabilities

None.

## Impact

- Route definitions and transition ordering in `src/router/`.
- Primary navigation in `src/components/layout/header/` and its Spanish and
  English locale resources.
- The About page and the existing Experience, Education, and Skills section
  components under `src/pages/about/`.
- Localized About-page link content and focused navigation tests, if a relevant
  test setup exists.
