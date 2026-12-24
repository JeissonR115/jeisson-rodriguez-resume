# Design

## Context

See `proposal.md` and the capability deltas for motivation and behavior. Experience and education facts currently live in `profile.json`, skill display data in `skills.json`, project technology labels in `projects.json`, and localized copy in i18next resources. The existing `Modal` provides dialog semantics, Escape and backdrop dismissal, focus trapping/restoration, and body scroll locking.

## Goals / Non-Goals

**Goals:** Establish one stable skill identity per bilingual skill; derive provenance from experience, education, and project relations; preserve existing career facts, project descriptions, and certificate metadata; support the same skill detail behavior from every visible technology or skill mention across the portfolio.

**Non-Goals:** Add routes or dependencies, rewrite unrelated copy, alter certificate documents or their existing preview UI, increase the Skills page's current four-item soft-skill display limit, or make decorative symbols and code syntax into controls when they do not name a technology or skill.

## Decisions

- **Use a normalized catalog and relation records.** Keep `src/data/skills.json` as the bilingual catalog `{ id, type, name: { es, en } }`, with optional existing evidence labels used by Skills. Experience and education retain their stable IDs, fact fields, `skillIds`, and bilingual `examples`. Null examples render the exact `[PENDIENTE]` marker; the supplied React and REST API examples remain only on the Mectronics junior-developer record.
- **Relate project technologies through the same catalog.** Replace raw project technology labels with stable `skillIds` in `src/data/projects.json`, adding catalog records for confirmed tools not already present, including Next.js, NestJS, Prisma, PostgreSQL, Godot 4, GDScript, and SCSS. Preserve project IDs, localized names, descriptions, roles, media, and order. Add a bilingual example map keyed by project skill ID only for examples that are confirmed; leave others null for `[PENDIENTE]`.
- **Reference, do not copy, certificate records.** Education/course records may list `certificateIds` that point to existing `profile.certifications` IDs. Keep the profile as the source for issuer, date, document ID, and localized certificate title. Link a certificate only when its course-to-skill relationship is supported; do not imply unrelated credentials prove a skill.
- **Derive skill provenance at runtime.** A typed helper filters experience, study, and project records by `skillIds` and resolves their linked certificates against the existing certification catalog. Do not maintain a separate skill-to-context index. Pass the selected origin so its example appears first; opening a global mention lists examples for each related context, with `[PENDIENTE]` where no example exists.
- **Keep Ambidata as the existing university project.** Use the current date range and institution already in the profile and verified repository facts: Node.js, Express, MongoDB, REST API, React, Chart.js, sensor-data visualization, and teamwork from the credited group work. Do not state unverified individual ownership or outcomes.
- **Use one shared trigger and detail panel.** A native-button skill trigger opens the same panel from chips and inline technology mentions. Home technology tags and labeled tool cards, the About summary/highlights, career copy, project descriptions/roles, project technology tags, and the portfolio technology description map named skills to catalog IDs. Use i18next React interpolation (for example, `Trans`) for inline mentions so punctuation and translation order remain natural. Keep only the SVGs and symbols that are decorative hidden from assistive technology. Pass an optional experience, study, or project origin. Project links navigate to stable project targets through the existing router query pattern. Reuse `Modal` focus and dismissal behavior and keep the panel ID and responsive classes scoped to the skill-detail variant.
- **Preserve responsive panel behavior and inspectable labels.** Show a right-side panel on desktop and a bottom sheet on mobile. Keep long labels visually ellipsized while exposing full text on hover/focus and to assistive technology.
- **Animate skill-panel exit toward the left.** Scope the close animation to the skill-detail variant so document-preview modals keep their behavior. Fade the panel while translating it a small distance left, and preserve delayed unmount until the transition finishes. Disable transform and transition for `prefers-reduced-motion`.
- **Keep education grouping useful.** Retain the standalone Platzi Node.js/Express study and its skill relationships, but show it as a normal course item inside the existing “Certificados y cursos” group. Remove the separate “Cursos y formación” subsection and do not create a certificate thumbnail or imply a credential exists.
- **Type and check relations strictly.** Define explicit TypeScript types for imported JSON, use string unions for skill type, and validate duplicate skill IDs, unresolved `skillIds`, and unknown certificate IDs. Keep the current four soft skills rendered in Skills while allowing additional soft skills in related experience and education chips.

## Risks / Trade-offs

- [Moving experience and education facts out of `profile.json` can break existing consumers] → Update consumers together and leave unrelated profile fields in place.
- [A certificate could appear to endorse every skill in a broad study record] → Keep course records granular and attach only directly supported skill and certificate references.
- [Project technology labels or inline copy can drift from the catalog] → Use stable skill IDs for rendered mentions and verify localized labels across all affected sections.
- [The existing modal was built for centered previews] → Keep the new presentation and exit animation scoped to skill details, preserving modal defaults for document previews.
- [The Platzi course could be mistaken for a certificate after regrouping] → Render it as a plain course without a thumbnail or document action.
- [Focus, long text, or motion may behave differently on mobile] → Keep native buttons and full accessible names, honor reduced motion, and verify keyboard/mobile behavior.
- [The skill catalog can grow beyond the current Skills page presentation] → Preserve that page's established display limit and expose additional related skills through contexts and provenance.

## Migration Plan

1. Extend the catalog and canonical experience, education, and project relations while retaining confirmed facts, IDs, project copy, media, and certificate metadata.
2. Add the shared trigger for skill chips, project tags, and inline technology mentions; derive project, experience, study, and certificate provenance.
3. Integrate Home, About, Experience, Education, Skills, and Projects; move the Platzi course into the existing certificate/course group without adding a fake credential.
4. Add the scoped leftward exit animation and verify Spanish/English copy, links, certificate previews, keyboard flow, reduced motion, and desktop/mobile layouts.
