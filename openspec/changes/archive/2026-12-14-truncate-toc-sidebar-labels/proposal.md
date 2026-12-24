# Proposal

## Why

The About page builds its desktop sidebar and mobile contents modal from the
same headings. Long translated certificate names exceed the available width
and can overlap the page content, making the section index difficult to scan.

## What Changes

- Constrain long table-of-contents labels to one line and truncate overflow
  with an ellipsis in both the desktop sidebar and mobile modal.
- Keep each complete, active-language heading available in a tooltip on hover
  and keyboard focus.
- Preserve the current layout, colors, active-item styling, scrolling,
  collapsible groups, and navigation behavior.

## Capabilities

### New Capabilities

- `table-of-contents`: Keeps section-index labels within their available space
  while exposing their complete translated text on hover and keyboard focus.

### Modified Capabilities

None.

## Impact

- `src/components/ui/tableOfContents/TocContent.tsx`
- `src/components/ui/tableOfContents/table-of-contents.scss`
- No new dependencies or translation keys are expected; labels are collected
  from the already translated page headings.
