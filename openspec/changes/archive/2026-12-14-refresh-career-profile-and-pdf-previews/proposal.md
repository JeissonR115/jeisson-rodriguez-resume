# Proposal

## Why

The portfolio still contains placeholders for career contributions and
credentials even though the candidate has now supplied the missing details.
The CV is available, and visitors should be able to inspect it and selected
certificates without loading every PDF when the page first opens.

## What Changes

- Update the graduation period to November 2026, localized by language, and
  replace the pending project-role text with the supplied OpenGarageFlow and
  Keepy Uppy contributions.
- Replace the current credential list with the ten selected certificates,
  using the supplied dates, issuers, and public Google Drive files.
- Copy the supplied CV into the site's public assets without moving or deleting
  the original file.
- Add lazily loaded certificate and CV previews. Each preview shows a small
  first-page view with an in-place loading state; activating it opens a modal
  with the full document and a download action. The page does not fetch every
  PDF at initial load.
- Keep the social-sharing image pending and omit its metadata URL until a
  separate image is supplied.

## Capabilities

### New Capabilities

- `career-profile`: Maintains the confirmed career record, selected credentials,
  CV download, and accessible on-demand PDF previews.

### Modified Capabilities

- `project-showcase`: Shows the newly confirmed contributions for OpenGarageFlow
  and Keepy Uppy without claiming that the OpenGarageFlow project was completed
  individually unless that is explicitly confirmed.

## Impact

- Content: `src/data/profile.json`, both education and project locale files,
  and the home-page CV action.
- UI: About-page credential cards, a reusable document preview, and the shared
  modal with localized loading, close, and download controls.
- Static assets: a public CV PDF; certificate PDFs remain hosted on Google
  Drive and require public link access.
- Metadata: no social preview image is added in this change.
