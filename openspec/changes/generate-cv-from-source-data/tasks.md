# Tasks

## 1. Configuration and source resolution

- [ ] 1.1 Add `cv.config.json` with Spanish as the default language, editable visible-section order and item lists, shortened text overrides, and explicit CV-only entries; verify entries can be added, changed, removed, and reordered without editing website code.
- [ ] 1.2 Implement source readers and ID validation in `scripts/cv/`; verify profile, social, education, experience, project, skill, and locale records resolve from their JSON and an unknown configured ID fails with its collection and ID before replacing outputs.
- [ ] 1.3 Configure the requested CV content: `Jeisson Felipe Rodríguez`, `Desarrollador de Software Junior`, source-backed contact/GitHub/LinkedIn, and `https://jeissonr115.github.io/jeisson-rodriguez-resume/`; summary `Desarrollador de software con enfoque backend en C#, .NET y SQL Server, y experiencia en React y TypeScript. Desarrollé APIs REST y participé en la migración de servicios WCF a microservicios en .NET 8.`; Resumen, Competencias, Experiencia, Proyectos, Educación, Certificados, and Idiomas; OpenGarageFlow and Keepy Uppy with confirmed roles and links; education `2022 – nov 2026 · diploma en trámite`; and Certiport JavaScript plus Master en React. Verify Entity Framework Core comes from source data and Docker/Podman are CV-only labels with no unsupported experience claim.

## 2. Markdown, PDF, and preview generation

- [ ] 2.1 Generate `scripts/cv/generated/jeisson-rodriguez-cv.md` from resolved config and JSON/locales on every `cv` run; verify it overwrites prior output, is not treated as hand-edited content, and is not copied into `dist`.
- [ ] 2.2 Add the custom one-column print CSS and `md-to-pdf` pipeline without a separate HTML template; verify the PDF has selectable text and active links, includes no interests section, targets one readable page, allows two pages, and fails clearly above two pages.
- [ ] 2.3 Generate `public/jeisson-rodriguez-cv-preview.png` from the first page of the generated PDF; verify the PDF and PNG overwrite the existing public filenames and the preview matches the PDF.

## 3. Deployment and integration verification

- [ ] 3.1 Add `pnpm cv` and update `predeploy` to run CV generation before the existing certificate-thumbnail generation and build; verify all generation packages are in `devDependencies` and any failed step stops the deploy chain.
- [ ] 3.2 Run `pnpm cv` and `pnpm build`; verify the PDF and PNG are present under their existing names in `dist`, the review Markdown is absent from `dist`, and visually inspect the rendered PDF and preview for content, readability, links, and page count.
