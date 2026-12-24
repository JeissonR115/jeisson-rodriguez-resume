# Tasks

## 1. Canonical skill and career data

- [x] 1.1 Define strict TypeScript shapes and normalize `skills.json` to stable bilingual skill records with technical/soft types; verify unique IDs, existing Skills-page evidence labels, and successful TypeScript build.
- [x] 1.2 Add canonical experience and education records with reused `skillIds`, localized examples, null pending examples, and only supported certificate references; verify every skill and certificate reference resolves and preserve the current profile facts.

## 2. Derived provenance and shared panel foundation

- [x] 2.1 Implement a typed provenance helper that derives experience, education, and certificate locations from `skillIds`; verify reused skills resolve all and only their related records.
- [x] 2.2 Extend the existing Modal with scoped panel ID and presentation options, then create the shared skill detail panel; verify desktop side-panel and mobile bottom-sheet layouts without changing existing document-preview behavior.

## 3. Career section integration

- [x] 3.1 Migrate Experience and Education to canonical records and render technical/soft skill buttons on each entry; verify both Mectronics roles, Ambidata, UNINPAHU, and course entries retain their confirmed labels, dates, and existing certificate previews.
- [x] 3.2 Make visible skills in the Skills section open the same detail flow while preserving current technical evidence labels and the four-item soft-skill display; verify existing section content remains available.

## 4. Skill details and localization

- [x] 4.1 Show the selected context's localized example or `[PENDIENTE]`, derived learning history, source links, and linked certificate actions; verify the supplied React and REST API example appears only for the Mectronics junior-developer context and contains no confidential details or invented metrics.
- [x] 4.2 Localize all panel/group labels in Spanish and English and keep `[PENDIENTE]` exact in both; verify all dynamic skill names, examples, and controls update with the active language.

## 5. Accessibility and integration

- [x] 5.1 Wire native skill buttons with localized names, `aria-expanded`, and `aria-controls`; verify focus visibility, dialog focus trap/restoration, Escape, backdrop close, keyboard navigation, and reduced-motion behavior.
- [x] 5.2 Verify navigation links reach the related experience/study, full long text remains inspectable after truncation, and no horizontal overflow occurs on desktop or mobile; run `pnpm build` and review the three sections in both locales.

## 6. Project skill relationships and provenance

- [x] 6.1 Add stable skill IDs for confirmed project technologies and relate each project to the canonical catalog; verify localized names and that every project skill reference resolves without duplicating labels in project data.
- [x] 6.2 Extend typed provenance to include projects and optional project examples; verify each skill lists all and only its related projects, experiences, studies, and linked certificates.
- [x] 6.3 Add stable project targets and provenance links to them; verify a skill opened from any section can navigate to the corresponding project card.

## 7. Portfolio-wide skill interactions

- [x] 7.1 Make the shared skill panel available to Home, About, Experience, Education, Skills, and Projects; verify one consistent panel can display the selected origin from each route.
- [x] 7.2 Convert visible named technology and skill mentions, including Home labels, localized copy, project tags, and project/site descriptions, into native localized controls; verify each opens the correct skill in Spanish and English without breaking surrounding text or links.

## 8. Education grouping and panel exit

- [x] 8.1 Move the Platzi Node.js/Express course into the existing “Certificados y cursos” group and remove its standalone one-item subsection; verify it remains a plain course with skill chips and no certificate preview.
- [x] 8.2 Add a subtle leftward exit animation scoped to the skill panel; verify its fade/translation completes before unmount, reduced-motion disables the transition, and document-preview modals remain unchanged.

## 9. Expanded integration verification

- [x] 9.1 Review every affected section in Spanish and English, verify project and career provenance links, pending examples, keyboard/focus behavior, inspectable long labels, and no horizontal overflow on desktop or mobile; run `pnpm build`.
