# Design

## Context

See `proposal.md` for the requested content and presentation changes. Existing page text is localized in `src/locales/es` and `src/locales/en`. Experience skill relations live in `src/data/experiences.json` and are rendered through `SkillGroups`; certificates are sourced from `src/data/profile.json`. The project carousel uses `object-fit: cover` and overlays its controls on media. `index.html` has a canonical URL and static Spanish social text; `src/i18n/i18n.ts` updates localized title and description, but no social image is configured.

## Goals / Non-Goals

**Goals:**
- Keep the existing visual language and relational skill data, changing only the requested content and display priorities.
- Preserve contact access, routes, certificate previews, and all existing skill provenance while making the specified controls more concise.
- Keep the OpenGarageFlow-specific image and control treatment from changing other project galleries.
- Publish an image that can be fetched by crawlers independently of the SPA runtime.

**Non-Goals:**
- Changing site routes, adding dependencies, or changing certificate/course facts.
- Removing skills from the relational data to satisfy the visible tag limit.
- Adding unsupported project features, metrics, employer details, or professional claims to the social image.

## Decisions

### Keep only two prominent Home actions

Remove the “about” action from the Home hero. Present project browsing and the existing CV preview/download control as the two prominent actions. Retain email as a low-emphasis text link so the existing contact path remains available without competing visually.

**Alternative considered:** remove email contact altogether. Rejected because contact is an existing user-facing capability and was not requested to be removed.

### Preserve all skill relationships and limit only experience chips

Retain each role's complete `skillIds` list for provenance. Reorder the linked IDs in the two Mectronics records so the first eight are the requested display priorities, and add an optional `maxSkills` presentation limit to `SkillGroups` used by the experience cards only. The practitioner ordering prioritizes VB.NET, C#, React, JavaScript, SQL Server, REST APIs, Git, and technical documentation. The junior ordering prioritizes C#, .NET 8, ASP.NET Core, REST APIs, WCF migration, SQL Server, React, and TypeScript. Other skill relationships stay available from the linked skill panel.

**Alternative considered:** truncate `skillIds` to eight. Rejected because it would remove valid learning/use provenance from the skill explorer.

### Separate the degree title from its completion status

Set the existing localized degree title to “Ingeniería de Desarrollo de Software” (and its English title) and render a localized completion/diploma status below it. Keep the confirmed period in the existing education record; do not create new dates or credential details.

### Feature four existing certificates and expand the rest

Order the displayed certificates using the existing IDs `its-javascript`, `master-react`, `javascript-react`, and `platzi-backend-java`. Render the other certificates behind an accessible disclosure button with `aria-expanded` and `aria-controls`; keep the separate course list unchanged. This avoids copying certificate metadata or changing document links.

### Make the OpenGarageFlow media mode project-specific

Extend the existing carousel with opt-in image-fit and control-placement options. For OpenGarageFlow use `contain` on the screenshot and reserve side rails for previous/next controls so they sit outside the screenshot content. Apply the same options to its card and gallery modal. Other project carousels keep their current crop and control layout.

**Alternative considered:** move all carousel arrows outside every image. Rejected because the requested correction names only OpenGarageFlow and a global layout change would unnecessarily alter other cards.

### Add a static social image using confirmed portfolio identity

Create one 1200 × 630 PNG using the current portfolio colors, typography, existing name, and current localized role/brand identity without adding claims. Store it as a public asset and reference its absolute GitHub Pages URL in both Open Graph and Twitter metadata. Add explicit Open Graph width/height and set Twitter's card type to `summary_large_image`. Keep the asset URL fixed because the public base and canonical site URL are fixed in the existing deployment.

**Alternative considered:** generate a screenshot of the live page. Rejected because its content can change with viewport and language, and it would not guarantee a clean 1200 × 630 composition.

## Risks / Trade-offs

- [An eight-label display limit can hide linked abilities] → Keep every `skillId` relation and limit only the visible chip list; all skills remain reachable through the skill explorer.
- [The 390-pixel viewport narrows the OpenGarageFlow screenshot when controls reserve side rails] → Keep the screenshot fully contained and verify readable fit on both card and modal at the requested viewport.
- [A static image URL can drift from deployment configuration] → Use the current canonical GitHub Pages origin and base path, and verify the built HTML contains that absolute asset URL.
- [Featured certificate order can be localized inconsistently] → Define order by stable certificate IDs and test both language labels and document links.

## Migration Plan

1. Update only the requested ES/EN text, skill ordering, and display priorities.
2. Add the accessible certificate disclosure and eight-chip presentation limit without changing relational skill data.
3. Add OpenGarageFlow carousel options and the static social image and metadata.
4. Run the production build and review affected pages in desktop and 390-pixel mobile viewports in both locales.
5. Revert the change as a unit if needed; no persistent or external data migration is required.
