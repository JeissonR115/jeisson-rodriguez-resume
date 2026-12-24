# Tasks

## 1. Audit and clean career data presentation

- [x] 1.1 Audit `src` data, components, locale resources, and routes for visible pending markers, empty optional values, and duplicate skill contexts; record each found item and its omit/retain treatment in the change summary, verifying the scan with `rg` and a review of the JSON catalogs.
- [x] 1.2 Refactor the skill detail panel to remove the “Ejemplo de uso” section label and all pending-marker fallbacks; render only non-empty summaries and available titles, organization labels, internal links, and credential links, verifying the rendered cases for records with and without each optional value.
- [x] 1.3 Consolidate repeated skill provenance by stable context ID, preserve distinct roles and studies, and show concise localized context summaries without repeating the skill title; verify C# and REST APIs lists include each expected context once and preserve configured links.
- [x] 1.4 Remove obsolete example-label translations and omit unavailable details in experience, education, project contribution, demo, and CV/credential controls; verify ES and EN contain no user-facing `[PENDIENTE]` marker or “Ejemplo de uso” label and no empty/broken control is rendered.

## 2. Add technology icons

- [x] 2.1 Add `@icons-pack/react-simple-icons` and update `pnpm-lock.yaml`; verify the package installs and imports under the project's TypeScript configuration.
- [x] 2.2 Create a typed `ICON_MAP` keyed by the inferred skill ID union and map only supported technology brands; verify unmapped technical and soft skills render their names without a broken icon.
- [x] 2.3 Render mapped icons in Skills, Education, and the skill provenance panel; add styles and decorative accessibility semantics, then verify icons do not appear in Home or unrelated interface areas.
- [x] 2.4 Render the shared mapped icon beside project technology labels while retaining text for unmapped technologies; verify project cards show icons and no icons are added to Home or unrelated controls.

## 3. Integration verification

- [x] 3.1 Review skill panels and education cards in Spanish and English; verify duplicate-free context links, credential links, omitted empty fields, visible keyboard focus, and no icon scope leakage, then run `pnpm build` and `pnpm lint` and address failures.
- [x] 3.2 Review project technology chips in Spanish and English, verify mapped and unmapped labels and accessible text, then run `pnpm build` and `pnpm lint` and address failures.
