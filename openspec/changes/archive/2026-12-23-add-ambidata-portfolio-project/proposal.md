# Proposal

## Why

Ambidata is already represented as an academic experience, but visitors cannot find it in the selected projects showcase. Adding the project in both languages will make its screenshots, collaborative context, learning-stage contribution, source repositories, and short video accessible while accurately distinguishing it from the candidate's current work.

## What Changes

- Add Ambidata to the selected projects with localized name, description, role, and technology labels, noting that it was a collaborative JavaScript project completed around April 2024 while learning React, Express, and Chart.js.
- Use the existing images in `public/projects/ambidata` and provide links to both source repositories and the YouTube video.
- Link the project card to its existing academic experience entry so visitors can navigate between the project and the related contribution in Spanish and English.
- Keep the project marked as having no live demo.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `project-showcase`: Include Ambidata as a localized academic project, expose its available media and source/video links, and connect it to the related experience entry.

## Impact

- `src/data/projects.json` and `src/data/experiences.json` for project metadata and cross-reference, if needed.
- `src/locales/es/projects.json`, `src/locales/en/projects.json`, `src/locales/es/experience.json`, and `src/locales/en/experience.json` for localized content and actions.
- Project card/link rendering and project showcase specifications as needed to provide source, video, and related-experience navigation.
- Existing Ambidata image assets under `public/projects/ambidata`.
