# Design

## Context

See proposal.md for the motivation and output contract. The Home page already reads the PDF and PNG from fixed public filenames. The existing `predeploy` command chains certificate-thumbnail generation and `build`; there is no GitHub Actions deployment workflow.

## Goals / Non-Goals

**Goals:**

- Build the CV from the current structured data and locale strings, with a declarative configuration for composition and user-provided CV-only details.
- Ensure the Markdown review output cannot be mistaken for a publishable website asset and is regenerated on every run.
- Make asset generation a required, fail-fast part of deploy preparation.

**Non-Goals:**

- Change React/SCSS, public page copy, CV links, or preview interactions.
- Create an independent HTML template or hand-maintained CV content model.
- Make CV-only details into website data or claim unprovided experience for a technology.

## Decisions

- **Resolve structured records from their owning source files.** Read profile and social data, education, experiences, projects, skills, and the selected language's locale JSON. Resolve configured source IDs against the correct collection before creating outputs. A missing ID fails with the ID and collection name. Never use fallback text to conceal missing source records.
- **Use configuration as composition, not a duplicate database.** `cv.config.json` contains the language, ordered visible sections, and editable lists of source-backed entries. Users can add or remove list entries, change order, and provide shortened text overrides. Custom CV-only values are explicit user-provided records without source IDs; if an entry references a source ID, that ID must resolve. Put the supplied summary and CV-only Docker/Podman competency labels in config; do not infer proficiency or job use for those tools.
- **Generate Markdown as a review artifact.** Write `scripts/cv/generated/jeisson-rodriguez-cv.md` from the resolved config and source records on every run. It is generated output, not an editing surface. Keep it outside `public/`; Vite only publishes the generated PDF/PNG assets and the Markdown is not copied into `dist`.
- **Render the Markdown directly with `md-to-pdf`.** Apply the custom print CSS through the converter. Do not author a standalone HTML template. This keeps the review text and PDF content aligned while allowing print-specific typography and page layout.
- **Build the requested Spanish content from sourced and supplied fields.** Keep the CV section order configurable, with the requested default: Resumen, Competencias, Experiencia, Proyectos, Educación, Certificados e Idiomas. Use the exact heading role, summary, and education line supplied in the proposal/request. Select OpenGarageFlow and Keepy Uppy by their existing IDs and use their localized role and available source/demo links. Select Certiport JavaScript (`its-javascript`) and Master en React (`master-react`) from profile data. Read contact, GitHub, LinkedIn, and language levels from data. Do not add an Interests section.
- **Use a one-column print layout and enforce the page budget after PDF creation.** CSS targets one page with readable type. If one page does not fit legibly, allow a second page; inspect the resulting page count and fail above two. Preserve text as PDF text and keep Markdown links as active PDF links.
- **Create the preview from the generated PDF.** Rasterize its first page to `public/jeisson-rodriguez-cv-preview.png` with a development-only PDF rendering tool. This makes the preview reflect the actual PDF page layout instead of an independently maintained image.
- **Make `predeploy` fail fast while preserving its existing work.** Set its chain to run `pnpm cv`, then `pnpm generate:certificate-thumbnails`, then `pnpm build`. The `&&` chain stops on any failure, before the existing `gh-pages` deploy command can publish. No workflow change is needed because deployment is run through the package script.
- **Keep all generation packages in `devDependencies`.** They are used only by scripts and do not enter the runtime website bundle.

## Risks / Trade-offs

- [Source/locales may not contain every requested CV-only detail] → Use only the supplied config extras for those details; do not infer missing facts.
- [Config edits can reference a removed record] → Validate all source IDs before writing any output and show the unresolved ID and its collection.
- [Markdown content may exceed the page budget] → Prefer configured concise text, retain readable type, and fail clearly above two pages.
- [PDF rasterization can vary between environments] → Pin the dev toolchain and use fixed page dimensions, scale, and print CSS; inspect the generated preview alongside the PDF.
- [Partial generation could leave mismatched assets] → Validate references before output and write the public PDF/PNG only after the Markdown and PDF pass validation.

## Migration Plan

1. Add config, generator, print CSS, and required development-only packages.
2. Run `pnpm cv`; verify it overwrites the review Markdown, public PDF, and public PNG at their fixed paths.
3. Run `pnpm build`; confirm the public PDF and preview appear in `dist` and the Markdown does not.
4. Run deploy through the existing package lifecycle. If generation fails, fix the config/source and rerun before publishing.

Rollback consists of reverting the generator/config/script changes and restoring the previous public PDF and preview from version control.
