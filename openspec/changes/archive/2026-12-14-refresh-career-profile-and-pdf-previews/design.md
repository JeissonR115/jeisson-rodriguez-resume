# Design

## Context

See `proposal.md` for the motivation and `specs/` for the behavior contract.
Career and credential data currently comes from `src/data/profile.json`, with
display copy in the Spanish and English locale files. The About page links
certificates directly. A shared modal already exists, and the project has no
PDF-rendering dependency.

## Goals / Non-Goals

**Goals:**

- Reuse the current data, localization, and modal patterns.
- Keep initial page loading independent of the full certificate and CV PDFs.
- Keep document access usable when a hosted preview cannot be displayed.
- Keep the CV asset compatible with the GitHub Pages base path.

**Non-Goals:**

- Add a social-sharing image or publish its metadata URL.
- Add the unselected certificates or copy certificate PDFs into the repository.
- Add a PDF-rendering dependency unless native/provider previews prove
  inadequate during implementation.

## Decisions

### Store document identity separately from translated copy

Keep dates, issuer identity, and stable document identifiers in profile data;
keep all visitor-facing credential names and descriptions in the existing
Spanish and English locale files. Store the graduation month as an ISO
year-month value and format it with the active i18next locale so it displays
as `noviembre de 2026` or `November 2026`.

This avoids duplicating locale-specific dates in profile data. The alternative
is storing preformatted date strings, which would make localization and
consistent sorting harder.

### Use provider/browser PDF views without a new dependency

Use Google Drive's thumbnail and preview URLs for the ten public certificate
files. Load card thumbnails lazily and mount a document viewer only after the
visitor requests it. Use the local public CV PDF with the browser's native PDF
viewer. Keep direct open/download links available alongside the embedded view.

This avoids downloading and bundling all certificates or adding a PDF parser.
The alternative is a client-side PDF renderer, which adds dependency and
cross-origin requirements for files hosted on Drive.

### Reuse the shared modal for the full document

Open the selected document in the existing modal, with a localized title and
close control, and retain its established Escape and overlay behavior. Keep the
preview trigger and direct document actions keyboard accessible. Use Vite's
base URL when constructing the local CV path so it works under the GitHub Pages
subpath.

### Make remote preview failure recoverable

Show loading state per document. If an embedded viewer reports an error or
does not load within a bounded wait, show a visible failure state with direct
open/download actions. Cross-origin viewers cannot expose their internal
errors to the page, so keep those actions available even before failure is
detected; do not make successful preview rendering the only route to a file.

## Risks / Trade-offs

- [Drive thumbnail or preview access may differ from ordinary file-link access]
  → Verify every selected file in an unauthenticated browser context; retain
  direct links and surface preview failures.
- [A slow connection may exceed the viewer wait threshold]
  → Keep the direct actions available while loading and let visitors retry the
  preview rather than blocking document access.
- [Native PDF rendering varies across mobile browsers]
  → Keep open/download actions visible in the modal and verify the experience
  on mobile-sized viewports.
- [The CV increases the deployed static asset size]
  → Add only the selected CV and check the production build output size.

## Migration Plan

1. Add the selected CV under a stable filename in `public/`, preserving the
   source file.
2. Update profile data and both locales, then add the reusable document
   preview and connect it to certificates and the home-page CV action.
3. Verify localized display, public Drive previews, downloads, loading/error
   states, keyboard interaction, and GitHub Pages asset paths.
4. If the preview flow must be rolled back, remove its UI and data fields and
   the added public CV asset; existing source files and external Drive files
   remain untouched.
