# Proposal

## Why

The public CV PDF and preview are maintained separately from the site's structured career data, which makes updates easy to miss or inconsistent. Generate both from the existing JSON and locale content so the downloadable CV stays traceable to confirmed information and updates with the normal deployment build.

## What Changes

- Add a configurable generator in `scripts/cv/` that reads the existing `src/data` and `src/locales` JSON as the source of truth and renders Markdown directly to PDF with `md-to-pdf`, a custom CSS file, and no separate HTML template.
- Add `cv.config.json` for language, visible sections and order, selected projects and certificates, shortened text, and user-supplied CV-only details. Configuration can add, change, and remove CV entries; any referenced source ID that does not exist must stop generation with a clear error.
- Overwrite a review-only Markdown file at `scripts/cv/generated/jeisson-rodriguez-cv.md` on every run. Do not publish or copy it to the website. Generate the PDF and PNG preview at the existing public paths and keep their current filenames.
- Produce a one-column CV with selectable text, active links, no interests section, and a one-page target. Fail if the result exceeds two pages.
- Include the supplied Spanish heading, summary, contact and social links, competencies, experience, OpenGarageFlow and Keepy Uppy with roles and links, education status, selected certificates, and languages. Keep CV-only competency labels such as Docker and Podman in configuration without adding unsupported experience claims.
- Add `npm run cv` and run it before the existing certificate-thumbnail generation and build in `predeploy`; keep all generation packages in `devDependencies`. A generation error must stop deployment.
- Leave visible website content and layout unchanged apart from the generated PDF and preview.

## Capabilities

### New Capabilities

None. This change adds build-time CV tooling and updates existing static assets without changing runtime website behavior.

### Modified Capabilities

None.

This change opts out of spec deltas because the website's runtime behavior is unchanged (`skip_specs: true`).

## Impact

- Adds `scripts/cv/`, `cv.config.json`, and a review-only generated Markdown file under `scripts/cv/generated/`.
- Updates `package.json` scripts and `devDependencies`.
- Overwrites `public/jeisson-rodriguez-cv.pdf` and `public/jeisson-rodriguez-cv-preview.png`; Vite will continue copying these assets to `dist`.
- Uses current career, project, skill, contact, and locale JSON. No React or SCSS changes are expected.
