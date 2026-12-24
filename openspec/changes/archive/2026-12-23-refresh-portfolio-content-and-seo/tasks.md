# Tasks

## 1. Localized profile content

- [x] 1.1 Update Home actions in Spanish and English so Projects and CV are the only prominent actions, retain email as a secondary link, and reorder About highlights with .NET then SQL Server and the requested WCF migration text; verify labels, order, and existing destinations in both locales.
- [x] 1.2 Update Mectronics role names and localized descriptions, remove the contractual note and “without metrics or internal information” phrase, and highlight the fleet dashboard and WCF migration; verify the supplied facts and translations in the experience data and locale files.
- [x] 1.3 Reorder each Mectronics record's existing `skillIds` for the chosen display priority and add an eight-skill display limit for experience cards only; verify no role shows more than eight chips and the full relational skill set remains available through provenance.

## 2. Education and skill evidence

- [x] 2.1 Separate the degree title from its localized completion/diploma status and feature Certiport JavaScript, Master in React, JavaScript (React), and Backend with Java before the remaining certificates; add accessible “Ver más”/“Show more” disclosure and verify expand/collapse, links, issuers, and dates in both locales.
- [x] 2.2 Mark Next.js, NestJS, and PostgreSQL for display in Skills using their existing personal-project relations; verify all three appear with personal-project evidence in Spanish and English.

## 3. OpenGarageFlow gallery

- [x] 3.1 Add opt-in contained image fit and side-rail carousel controls, enable them for OpenGarageFlow in its card and modal, and verify the screenshot is not cropped or covered by controls while other project carousels retain their current behavior.

## 4. Social metadata

- [x] 4.1 Create a public 1200 × 630 social image using existing portfolio identity and confirmed text; verify its pixel dimensions and public path.
- [x] 4.2 Add the absolute image URL to Open Graph and Twitter metadata, set Open Graph dimensions and Twitter `summary_large_image`, and verify the built HTML contains valid image metadata without a broken placeholder URL.

## 5. Integration review

- [x] 5.1 Run `pnpm build` and review Home, About/Experience, Education, Skills, and Projects in Spanish and English at desktop and 390-pixel mobile widths; verify no text or screenshot clipping, carousel controls avoid the screenshot, focus remains visible, and the requested content is correct.
