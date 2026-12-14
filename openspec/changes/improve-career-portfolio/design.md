# Design

## Context

See `proposal.md` for the motivation and scope. The application is a React/TypeScript Vite site using HashRouter, with Spanish as the default i18next language and English resources. Profile, project, and skill data live in JSON files; page copy lives in paired locale namespaces. `EducationSection` currently renders certificate names without links, `SkillsSection` expects numeric scores, and the About route has no `h1`. The static HTML declares English while the application starts in Spanish. There are no existing portfolio test files.

The public OpenGarageFlow repository is marked early development and has no live demo. Its current web page supports company registration, sign-in, workspace context, and team-member creation. Customer and vehicle read endpoints exist, but their create/update/delete handlers are templates; do not describe work orders, inventory, or customer/vehicle writes as working features.

## Goals / Non-Goals

**Goals:**

- Keep resume, project, and certification content in the existing data and locale structures.
- Make unresolved facts and assets explicit as `[PENDIENTE]`, without fabricating content or publishing dead links.
- Ensure external credential links are direct resources and safely opened in a new tab.
- Preserve the GitHub Pages base path and HashRouter behavior.
- Validate the finished presentation in both languages and themes, including accessible controls and actual Lighthouse results.

**Non-Goals:**

- Publishing or modifying Mectronics source code or disclosing internal project names, customer details, or fleet identifiers.
- Adding a live demo or changing the OpenGarageFlow repository.
- Claiming unverified project ownership/contributions, dates, certification dates, or performance metrics.
- Adding a new runtime package or changing the site's routing model.

## Decisions

### Reuse existing JSON and i18n patterns

Extend `src/data/profile.json`, `src/data/projects.json`, and `src/data/skills.json`, plus the paired locale namespaces. Update the existing section components to render the changed data. This keeps content in its established source of truth; a new CMS or a duplicated page-specific content model would add complexity without a need.

Represent experience as separate entries:

- Mectronics support/practicum: December 2024–June 2025; official title remains `[PENDIENTE: confirmar nombre del primer cargo]`.
- Mectronics junior developer: June 2025–July 2026; describe the generalized fleet-monitoring dashboard, reusable UI components, and related query/API work without confidential names or unprovided impact figures.
- Software-development engineering: graduated, diploma in process; graduation date remains `[PENDIENTE: fecha de egreso]` and must not render as “Present”.

Use the supplied About copy in Spanish and a faithful English translation. Use the role heading “Software Developer / Desarrollador de Software” rather than “Software Engineer / Ingeniero de Software”.

### Make missing assets safe and visible as pending

The CV PDF and social-preview image have not been supplied. Keep their paths as `[PENDIENTE]` in the plan/data notes; do not create fake files or metadata URLs. Show a localized disabled CV control while the PDF is missing; make it a working download link only after a real public PDF exists. Until then, keep the contact action available and report the CV file as pending. Do not output a broken `og:image` tag.

Use the supplied direct certificate resources:

| Credential | Link |
|---|---|
| Information Technology Specialist in JavaScript — Certiport | `https://drive.google.com/file/d/1_dS7Szi374UVbLiykJmITsLi1y_vhRUe/view?usp=drive_link` |
| Desarrollador de JavaScript (React) | `https://drive.google.com/file/d/1Z-ir-TEyy632k2rxqT3FgUuSVWEg8P7x/view?usp=drive_link` |
| Certificación Módulo 1 Industrias Creativas | `https://drive.google.com/file/d/13_ABot6e2sfk2KxJ3u04hY3HjFrhYSNt/view?usp=drive_link` |
| Platzi — Desarrollo Backend con Java | `https://platzi.com/p/JeissonR115/ruta/30074-ruta/diploma/detalle/` |
| Platzi — Desarrollo Frontend con JavaScript | `https://platzi.com/p/JeissonR115/ruta/30065-ruta/diploma/detalle/` |
| Platzi — Frontend con React.js | `https://platzi.com/p/JeissonR115/ruta/7043-ruta/diploma/detalle/` |
| Platzi — Fundamentos de Programación y Desarrollo Web | `https://platzi.com/p/JeissonR115/ruta/7039-ruta/diploma/detalle/` |

Also list “Formación para el empleo — Desarrollo móvil” (November 2025) and “Platzi — Backend con Node.js y Express”; their credential URLs and any missing dates remain pending. Order JavaScript/React credentials first, followed by backend and supplementary training. Open supplied links in a new tab with `rel="noopener noreferrer"`. Use the direct React certificate file above rather than the earlier shared Drive folder.

### Keep project cards evidence-based

Remove the self-referential Portfolio card from featured projects and add its repository link to a localized “About this site” section. Order OpenGarageFlow before Keepy Uppy. For OpenGarageFlow, describe company registration, sign-in, workspace context, and team-member creation only; state that no live demo is available and link the repository. Treat the user's specific contribution as `[PENDIENTE: confirmar mi rol en OpenGarageFlow]` unless confirmed before implementation. Keepy Uppy remains secondary; confirm its contributor role before claiming it.

### Replace self-rated scores with evidence labels

Change technical skill data from `{name, score}` to a localized experience-context value such as “professional experience”, “personal project”, or “learning”. Render no numeric score and retain only three or four soft skills. This avoids presenting subjective numbers as externally measured proficiency.

### Update metadata without adding a dependency

Keep a descriptive Spanish default title/description in `index.html`. Use the existing i18next language-change lifecycle to update `document.documentElement.lang`, title, description, and Open Graph/Twitter text for the selected locale. Use the deployed GitHub Pages URL with the repository base path, not a hash route, for canonical/share URL metadata. Add a real absolute social image URL only after the asset is supplied. A new head-management package is unnecessary for this small static portfolio.

### Apply accessibility changes within existing controls

Give the About route its own `h1`; keep the existing Home and Projects page-level headings. Localize the menu and carousel button names in the existing locale resources, expose menu expanded state, and ensure the carousel controls remain native keyboard-operable buttons. Verify visible focus and WCAG AA contrast in both themes; do not rely on color alone to identify selected controls.

### Documentation, checks, and commits

Rewrite both README files to reflect the actual `src/data`, `src/locales`, provider, routing, and GitHub Pages setup. Use the existing `pnpm build` and `pnpm lint`; manually verify the external links and run Lighthouse against the production preview, recording measured results rather than promising a score. No test runner currently exists.

During implementation, inspect and preserve the pre-existing uncommitted locale edits. Make one narrowly scoped Gitmoji commit per completed implementation task, staging only that task's intended files; do not include unrelated working-tree content.

## Risks / Trade-offs

- [Pending employment title or graduation date may be mistaken for finished content] → Keep `[PENDIENTE]` explicit in editable content and include it in the final handoff; do not replace it with guesses.
- [CV or social image remains unavailable] → Keep the contact link usable and omit broken download/image targets until the actual assets are provided.
- [OpenGarageFlow is early-stage and has no demo] → State that status, link only to its source, and exclude planned or template-only operations from its feature description.
- [Drive or third-party credential access changes] → Verify every supplied URL during implementation and report inaccessible links rather than silently substituting another resource.
- [Existing user edits overlap locale files] → Review the current diff before changing those files and preserve unrelated edits.

## Migration Plan

No database or API migration is required. Build and verify the site locally, then deploy through the existing GitHub Pages workflow. If the deployed content or metadata is incorrect, redeploy the previous version while correcting the affected data or locale entry.
