# Tasks

## 1. Career record and positioning

- [x] 1.1 Update the profile, education, and ES/EN experience data to show Mectronics S.A. support/practicum (Dec 2024–Jun 2025) and junior developer (Jun 2025–Jul 2026) as separate entries; mark the first official title and graduation date `[PENDIENTE]`, state graduate/diploma-in-process status, and use only generalized, non-confidential contribution details. Verify both About locales and `pnpm build`. Commit this task separately with a Gitmoji message, e.g. `📝 Clarify career history`.
- [x] 1.2 Replace generic Home/About copy in both locales with the supplied role focus and stack; add the email contact action and a disabled localized CV control while the PDF is missing; update LinkedIn to the supplied canonical URL. Verify the visible controls and their destinations in Spanish and English, with no CV link to a missing file. Commit separately, e.g. `✨ Clarify portfolio positioning`.

## 2. Project showcase

- [x] 2.1 Remove the self-referential Portfolio project card and move its corrected GitHub source link to a localized “About this site” section; show OpenGarageFlow first and Keepy Uppy second. Describe only verified OpenGarageFlow behavior, state that it is early-stage with no demo, and mark unconfirmed personal project roles `[PENDIENTE]`. Verify both project-page locales, card order, source URLs, and absence of an OpenGarageFlow demo action. Commit separately, e.g. `💼 Curate project evidence`.

## 3. Credentials and skills

- [x] 3.1 Replace the generic certificate entries with the supplied Certiport, Drive-file, and Platzi credentials, grouped JavaScript/React first; add mobile-development training and Node.js/Express with missing links marked `[PENDIENTE]`. Localize names and use `target="_blank"` with `rel="noopener noreferrer"` for available links. Replace numeric skill scores with localized evidence-context labels and retain four existing soft skills. Verify the rendered ES/EN lists, link attributes, and `pnpm build`. Commit separately, e.g. `📜 Add credential evidence`.

## 4. Metadata and accessibility

- [x] 4.1 Add descriptive default title/description, canonical public URL, Open Graph and Twitter metadata; synchronize `document.documentElement.lang` and localized metadata with i18next. Keep social image `[PENDIENTE]` and omit its metadata URL until the asset exists. Verify metadata on initial Spanish load and after switching to English, without changing HashRouter or the GitHub Pages base path. Commit separately, e.g. `🔎 Add localized metadata`.
- [x] 4.2 Add one meaningful `h1` per route; localize the mobile-menu and carousel accessible names, expose menu expanded state, and ensure visible focus, keyboard operation, and WCAG AA text/control contrast in light and dark themes. Verify keyboard-only operation and contrast thresholds in both themes and locales. Commit separately, e.g. `♿ Improve accessible navigation`.

## 5. Documentation

- [x] 5.1 Rewrite the Spanish and English README files to describe the actual `src/data`, locale, provider, and HashRouter structure, current GitHub Pages deployment, and working `pnpm` commands. Verify the documented structure against the repository and run the documented build command. Commit separately, e.g. `📚 Refresh project documentation`.

## 6. Integration verification

- [x] 6.1 Run `pnpm build` and `pnpm lint`; smoke-check Home, About, and Projects in both languages and themes; verify internal, social, repository, and supplied credential links; confirm pending CV/image assets do not create broken targets; run Lighthouse on the production preview for mobile and desktop and report the measured Performance, Accessibility, and SEO results. Do not claim unmeasured scores.
