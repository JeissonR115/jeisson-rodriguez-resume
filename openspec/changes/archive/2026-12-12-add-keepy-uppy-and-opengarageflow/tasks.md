# Tasks

## 1. Project content and actions

- [x] 1.1 Add Keepy Uppy and OpenGarageFlow project records with repository
  links, the optional Keepy Uppy demo link, technology labels, and polished
  English and Spanish names/descriptions; verify `pnpm build` and inspect both
  project descriptions in each language.
- [x] 1.2 Render separate localized repository and optional demo actions on
  project cards; verify Keepy Uppy shows both actions, OpenGarageFlow shows
  only its repository action, and each action opens its configured URL in both
  languages.

## 2. Project previews and integration

- [x] 2.1 Configure the available PNG screenshots and update carousel URL
  generation to respect Vite's `BASE_URL` and nested project paths; verify the
  images load in development and in a production preview under
  `/jeisson-rodriguez-resume/`.
- [x] 2.2 Run `pnpm lint` and `pnpm build`, then inspect the projects page to
  confirm the new previews and links work and the existing API REST project
  and no-image cover behavior remain intact.

## 3. Video previews

- [x] 3.1 Add `gameplay.mp4` and `node-system-demo.mp4` as Keepy Uppy carousel
  items beside its screenshots; use native controls, inline playback,
  metadata-only preload, and no autoplay. Verify playback starts only after
  the visitor activates play and stops when navigating away.
- [x] 3.2 Verify both videos load under the development root and production
  `BASE_URL`, then run `pnpm lint` and `pnpm build`; confirm image-only projects
  and the generated cover remain intact.
