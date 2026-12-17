# Jeisson Rodríguez — Software Developer Portfolio

[Español](README.es.md)

Personal portfolio built with React, TypeScript, Vite, and SCSS. It presents
my experience, projects, skills, and education in Spanish and English, with
light and dark themes.

**Live site:** [jeissonr115.github.io/jeisson-rodriguez-resume](https://jeissonr115.github.io/jeisson-rodriguez-resume/)

## Stack

- React 19 and TypeScript
- Vite
- React Router with hash-based routing
- i18next and react-i18next
- SCSS

## Project structure

```text
src/
├── components/
│   ├── layout/       # Site header and footer
│   └── ui/           # Reusable buttons, carousel, modal, tags, and more
├── context/theme/    # Theme provider and hook
├── data/             # Profile, projects, skills, and social links
├── i18n/             # i18next configuration and types
├── locales/
│   ├── en/           # English translation namespaces
│   └── es/           # Spanish translation namespaces
├── pages/            # Home, About, and Projects pages
├── router/           # HashRouter routes and transition logic
├── services/
│   ├── fab/          # Floating action button provider and portal
│   └── modal/        # Modal provider and portal
├── styles/           # Global styles, reset, typography, and variables
├── App.tsx           # Shared page layout
└── main.tsx          # Application entry point and providers
public/               # Public assets, including project media and certificate thumbnails
```

Factual portfolio content lives in `src/data/`; translated interface copy
lives in matching files under `src/locales/en/` and `src/locales/es/`.

## Run locally

Requires Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Vite prints the local development URL. Routes use hashes, for example
`/#/about` and `/#/projects`.

## Commands

```bash
pnpm build      # Type-check and create the production build in dist/
pnpm preview    # Preview the production build locally
pnpm lint       # Run ESLint
pnpm format     # Format the repository with Prettier
pnpm generate:certificate-thumbnails # Refresh local previews from Google Drive
pnpm deploy     # Build and publish dist/ to GitHub Pages
```

The deploy pre-step refreshes certificate thumbnails from publicly accessible
Google Drive files before building. The page then lazy-loads the local images
from `public/certificates/`.

The site is deployed to GitHub Pages. Production assets use the
`/jeisson-rodriguez-resume/` base path configured in `vite.config.ts`;
hash-based routing keeps page navigation compatible with GitHub Pages.
