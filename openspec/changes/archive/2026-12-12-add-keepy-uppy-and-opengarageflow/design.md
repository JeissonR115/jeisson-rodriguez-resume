# Design

## Context

See proposal.md for motivation and specs/project-showcase/spec.md for user
visible requirements. Project entries currently have one `href`, a string list
of technologies, and image paths. The projects page renders a single
GitHub-labelled action. The carousel currently builds root-absolute image URLs
below `/projects/`, while production is deployed under the Vite base path
`/jeisson-rodriguez-resume/`. Screenshots for both new projects already exist
in nested directories under `public/projects/`.

## Goals / Non-Goals

**Goals:**

- Represent a repository URL and an optional demo URL independently.
- Render localized actions only for links that are present.
- Add accurate bilingual descriptions, stack labels, and available screenshots
  for both projects.
- Include Keepy Uppy video clips in the carousel with user-controlled playback.
- Make public screenshot URLs work under both the development root and the
  production base path.

**Non-Goals:**

- Add or change the projects' external applications or repositories.
- Add video clips for OpenGarageFlow; none are currently available.
- Add project setup instructions to the portfolio.

## Decisions

### Keep repository and demo destinations separate

Model the GitHub repository as the source action and the live browser game as
an optional demo action. Keepy Uppy will have both URLs; OpenGarageFlow will
have only its repository URL. Render the demo action conditionally and use
separate English and Spanish labels, rather than relabelling a single
destination as “GitHub” for every project.

### Reuse the current project-card and carousel layout

Keep the existing project grid, card, and image carousel. Store screenshot
paths relative to `public/projects/`, including their existing project
subdirectory, and build public URLs with Vite's `BASE_URL` so they resolve in
development and beneath the production base path without moving the untracked
assets. Represent carousel entries with a media type and path so screenshots
and videos can share the existing navigation.

Add `gameplay.mp4` and `node-system-demo.mp4` from
`public/projects/keepy-uppy/`. Render them with native controls, `playsInline`,
and `preload="metadata"`; do not autoplay. Changing carousel items stops the
previous video. Keep videos unloaded beyond metadata until a visitor chooses
to play them.

### Use repository-verified project details

Keepy Uppy is a Godot 4.x/GDScript local balloon game with one-player bot and
two-player modes. OpenGarageFlow is an open-source workshop-management
platform in early development, with a Next.js web app and a NestJS API using
Prisma and PostgreSQL. Describe OpenGarageFlow's customer, vehicle, work-order,
inventory, and team workflows as its project focus, not as a claim that every
module is complete.

Suggested localized descriptions:

- **Keepy Uppy (en):** “A local balloon game built with Godot 4. Play against
  a bot or challenge a friend on the same keyboard. Try the browser version;
  two-player play is recommended while web CPU usage is being optimized.”
- **Keepy Uppy (es):** “Un juego local de globos creado con Godot 4. Enfréntate
  a un bot o reta a alguien en el mismo teclado. Prueba la versión web; se
  recomienda jugar de a dos mientras se optimiza el uso de CPU en el
  navegador.”
- **OpenGarageFlow (en):** “An open-source automotive workshop management
  platform in early development, built with Next.js, NestJS, Prisma, and
  PostgreSQL. It aims to bring customer, vehicle, work-order, inventory, and
  team workflows together. Explore the repository or run it locally.”
- **OpenGarageFlow (es):** “Plataforma open source para la gestión de talleres
  automotrices, en una etapa temprana de desarrollo y construida con Next.js,
  NestJS, Prisma y PostgreSQL. Busca reunir la gestión de clientes, vehículos,
  órdenes de trabajo, inventario y equipo. Revisa el repositorio o ejecútala
  localmente.”

## Risks / Trade-offs

- [The game is playable in the browser, but its CPU use is still being
  optimized] → State the two-player recommendation in both descriptions and
  avoid promising optimized browser performance.
- [OpenGarageFlow is early in development] → Describe its scope as a focus or
  goal and do not imply that every planned module is complete.
- [Project screenshots live in untracked asset directories] → Reference the
  existing files without moving, deleting, or replacing them.
- [The two available video clips total about 18 MB] → Do not autoplay and limit
  preloading to metadata so merely viewing the carousel does not load both
  full videos.
