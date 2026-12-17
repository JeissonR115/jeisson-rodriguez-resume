# Proposal

## Why

Technology names appear throughout the portfolio, including Home and project cards, but only skills in the career sections currently reveal where they were learned or used. A shared interaction backed by canonical skill relationships will make those mentions useful and consistent in Spanish and English without inventing examples.

## What Changes

- Extend the shared skill interaction to every visible named technology or skill in Home, About, Experience, Education, Skills, and Projects, including Home technology labels, project technology tags, and named skills in localized copy. Activating any mention opens the same detail panel.
- Relate project records to the bilingual canonical skill catalog as well as experience and education records. Derive provenance from these relations so the panel can link to every relevant project, experience, study, and existing certificate.
- Keep technical and soft skill groups on each experience and study. Use a localized project example when supported by confirmed project content and `[PENDIENTE]` otherwise.
- Keep the standalone Platzi course record and its skill relationships, but show it inside the existing “Certificados y cursos” group instead of a separate “Cursos y formación” heading with one entry.
- Keep the current Mectronics positions and Ambidata university project. Use the confirmed public Ambidata backend and frontend repositories to link Node.js, Express, MongoDB, REST APIs, React, Chart.js, sensor data visualization, and relevant teamwork; do not add metrics or confidential details.
- Reuse the existing modal behavior where suitable, with a side panel on desktop and bottom sheet on mobile. Add a subtle close animation that fades and moves the panel from right to left; honor reduced-motion preferences and preserve keyboard, focus, Escape, outside-click, and visible-focus behavior.
- Add localized labels and pending-example text in Spanish and English, while keeping `[PENDIENTE]` as the visible pending marker in both languages.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `career-profile`: add relational skill evidence, categorized skill chips, examples, and derived experience/education/certificate provenance across the Experience, Education, and Skills sections.
- `project-showcase`: make technology names in Home and project content open the shared skill detail behavior and include project provenance.
- `accessibility`: define keyboard and assistive-technology behavior for the interactive skill detail panel and its triggers.

## Impact

- Data: `src/data/profile.json`, `src/data/skills.json`, and canonical experience, education, and project relationships and examples.
- UI: interactive technology mentions across Home, About, Experience, Education, Skills, and Projects, using the shared skill detail panel and existing `Modal`.
- Localization: Spanish and English resource files for interactive inline mentions and detail content.
- No new dependencies or unrelated section changes are planned.

## Evidence and Assumptions

- Preserve the existing `ambidata-pia` entry as a university project. Its repository readmes and package metadata describe a team PIA, an Express/MongoDB REST API for sensor data, and a React frontend with date/sensor filtering and Chart.js visualizations. See [Ambidata backend](https://github.com/JeissonR115/ambidada_PIA) and [Ambidata frontend](https://github.com/JeissonR115/ambidata_PIA__frontend).
- Existing certificate records remain the source for certificate names, issuers, dates, and document links. Education records will reference certificate IDs where a course-to-skill relationship is supported by the supplied course title or the user's content.
