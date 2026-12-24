# Design

## Context

Projects are configured in `src/data/projects.json` and localized through matching `projects.json` resources. Project cards currently render one source link and an optional demo link; their carousel accepts local images and videos. Career entries are separately configured in `src/data/experiences.json`, with localized descriptions and existing query-based entry navigation. Ambidata already has an academic experience entry and three local images. See `proposal.md` and the project-showcase delta for the user-facing contract.

## Goals / Non-Goals

**Goals:**

- Reuse existing project, locale, media, and career-entry patterns.
- Make Ambidata's two code repositories, video, and matching experience reachable from both directions.
- Keep the content clear about its collaborative, academic, learning-stage context and approximate completion date.

**Non-Goals:**

- Publish or deploy the project or imply that a live demo exists.
- Rebuild the old application or represent it as evidence of current proficiency.
- Add a general external-video player or change unrelated project cards.

## Decisions

- **Represent the two repositories as distinct source destinations.** Keep the existing primary repository action pattern and add a second localized source action for the frontend repository. A single combined destination would hide one codebase; duplicating the same source label without distinguishing the repositories would be unclear.
- **Link the YouTube video as an external resource.** The current carousel plays local video files only. Add a labeled outbound video link instead of embedding external playback or downloading/rehosting the clip; this keeps the supplied video accessible without expanding carousel behavior.
- **Use existing in-page entry navigation for the project/experience connection.** Link from the project card to `/experience?entry=ambidata-pia`, and from its experience entry to `/projects?entry=ambidata-pia`, with labels translated through the existing locale files. This reuses the app's current `entry` deep-link behavior.
- **Keep existing academic experience data and refine only if needed for consistency.** The record already identifies the project as academic and has bilingual examples for Node.js, Express, MongoDB, Chart.js, sensor visualization, and teamwork. Preserve confirmed details and only adjust content or skills where needed to reflect the supplied JavaScript/React learning context without inventing contributions.
- **Use configured image paths already present in `public/projects/ambidata`.** Reference those assets in the project catalog; no new imagery is required.

## Risks / Trade-offs

- [The provided YouTube clip may be unavailable or private] → Keep it as an ordinary external link and avoid claiming that it is playable inline.
- [The project is old and collaborative, so role claims can be overstated] → Localize explicit learning-stage and team context and describe only the supplied/confirmed contribution.
- [Two repositories may have overlapping names] → Use distinct localized labels indicating backend and frontend based on the supplied repository URLs.

## Migration Plan

No data migration is required. Add the project record and locale content, wire the reciprocal entry links, and verify both languages and URLs in the rendered portfolio. Rollback consists of removing the Ambidata project configuration and link actions; the existing academic experience can remain independently listed.
