# Tasks

## 1. Responsive labels and tooltip

- [x] 1.1 Update the shared table-of-contents TSX and SCSS so parent and nested labels use a flexing, shrinkable text span and truncate to one line with an ellipsis. Constrain desktop and mobile widths without removing vertical scrolling; expose the full localized label on hover and keyboard focus. Verify long Spanish and English labels fit without overlap in the desktop sidebar and mobile panel, and that hover/focus reveals the full text. Keep the implementation focused on the relevant TSX and SCSS fragments.

## 2. Integration verification

- [x] 2.1 Run `pnpm build` and verify in the browser that truncation preserves active-item highlighting, parent expansion, scrolling, and navigation in both locales, themes, and desktop/mobile layouts.
