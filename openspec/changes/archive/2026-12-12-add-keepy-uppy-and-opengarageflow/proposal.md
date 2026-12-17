# Proposal

## Why

The portfolio currently omits two projects that better represent the author's
game-development and full-stack work. Adding them with accurate English and
Spanish descriptions, useful previews, and links appropriate to each project's
availability makes both projects easier to discover and evaluate.

## What Changes

- Add Keepy Uppy, linking to its published browser game and source repository.
- Add OpenGarageFlow, linking to its source repository; do not show a demo link
  because it has no published demo.
- Provide concise, accurate project descriptions and localized link labels in
  English and Spanish.
- Use available project screenshots and Keepy Uppy video clips in the existing
  project-card carousel.
- Distinguish playable demos from source-code links, showing the demo action
  only when a project has a demo URL.
- Keep project videos paused until a visitor starts playback.

## Capabilities

### New Capabilities

- `project-showcase`: Display localized project details, image and video
  previews, and optional demo and repository actions in the portfolio.

### Modified Capabilities

None.

## Impact

- `src/data/projects.json` and `src/locales/{en,es}/projects.json`
- The projects page and its project-card actions
- Existing project preview assets under `public/projects/`
- No new runtime dependencies or backend services
