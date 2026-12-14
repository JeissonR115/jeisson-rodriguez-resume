# Proposal

## Why

The portfolio does not yet present Jeisson's confirmed education, work history, target roles, or evidence consistently, and its project page contains a broken source link and claims that exceed what OpenGarageFlow currently implements. Improving the content and its supporting metadata now will make the portfolio a more reliable application for junior frontend and C#/.NET roles.

## What Changes

- Present Jeisson as a software developer and software-engineering graduate with the diploma in process; separate the support and junior developer positions using the supplied dates, leaving the first title visibly pending confirmation.
- Replace generic landing/about copy with the supplied frontend and C#/.NET focus, and describe Mectronics work only in generalized terms without confidential details or unverified metrics.
- Add contact and CV actions, with the CV asset marked pending and no broken download target until the PDF is supplied.
- Curate project cards: move the portfolio's self-referential card to an “About this site” section, put OpenGarageFlow first using only verified working behavior, and retain Keepy Uppy as a secondary project.
- Replace numeric skill ratings with experience-context labels and reduce soft skills to a short list.
- Replace generic certification entries with the supplied credentials, prioritize JavaScript/React, localize their names, and mark missing dates or links pending.
- Add localized page metadata and current document language, improve keyboard and screen-reader access, and document the actual project structure and GitHub Pages deployment in both READMEs.

## Capabilities

### New Capabilities

- `career-profile`: Presents accurate, localized career information, credentials, skills, contact options, and CV access.
- `site-metadata`: Provides localized browser and social-sharing metadata that reflects the active language.
- `accessibility`: Ensures the portfolio's headings, controls, focus states, and text contrast are usable and perceivable.

### Modified Capabilities

- `project-showcase`: Requires truthful, contribution-aware project descriptions and curated project ordering while preserving localized details and available source/demo links.

## Impact

- Affected content and UI: `src/data/profile.json`, `src/data/projects.json`, `src/data/skills.json`, home/about/experience/education/skills/projects pages, shared navigation and carousel controls, and both locale trees.
- Affected document and documentation: `index.html`, language initialization, `README.es.md`, and `README.md`.
- External links: supplied credential URLs, LinkedIn, GitHub project links, and the existing email contact. No new runtime dependency or API is required.
- Unresolved assets/details: CV PDF, social preview image, first Mectronics role's official title, graduation date, and missing credential dates/links remain explicit pending items; the implementation must not publish dead links or fabricated details.
