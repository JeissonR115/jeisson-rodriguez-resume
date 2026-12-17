# Tasks

## 1. Reusable decorative components

- [x] 1.1 Add typed code-symbol and section-divider components with their
      variants, size/color tokens, and animation toggle; verify the component API
      with `pnpm build` and `pnpm lint`.
- [x] 1.2 Add theme-aware 2D and CSS 3D figure variants for circles, dotted
      grids, diagonal lines, geometric forms, cubes, wireframe spheres, rings, and
      pyramids; verify TypeScript and SCSS with `pnpm build` and `pnpm lint`.
- [x] 1.3 Add the scroll-parallax decorative background and ornamental
      `ScoreDots` components; verify both compile and pass `pnpm build` and
      `pnpm lint`, without introducing a runtime or test dependency.

## 2. Page integration

- [x] 2.1 Integrate shared symbols, background, and figure decorations into
      the Home hero, replacing duplicate dotted treatment where appropriate;
      verify the parallax responds to scroll, stops for reduced motion, and leaves
      copy/actions unchanged in the browser.
- [x] 2.2 Add shared heading markers and separators to About and reuse the
      shared 3D figure for its existing cube; verify both themes, mobile sizing,
      reduced motion, and route transitions in the browser.
- [x] 2.3 Add shared section decorations and card-corner details to Projects,
      including decorative-only `ScoreDots`; verify project content, links, and
      the carousel's interactive pagination remain unchanged in the browser.

## 3. Integration verification

- [x] 3.1 Verify Home, About, and Projects together at desktop and mobile
      widths, in light and dark themes, and with reduced motion enabled; confirm
      no horizontal overflow or interference with keyboard controls, modals, FAB,
      or route transitions, then run `pnpm build` and `pnpm lint`.
