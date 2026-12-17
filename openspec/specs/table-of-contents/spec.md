# Table of Contents Specification

## Purpose

Keeps the About page's section index readable at desktop and mobile widths,
while letting visitors identify the full translated heading behind a
truncated label.

## Requirements

### Requirement: Section-index labels stay within the available width
The section index SHALL keep parent and nested labels on one line, truncate labels that do not fit with an ellipsis, and prevent them from overlapping adjacent page content.

#### Scenario: Long heading in the desktop sidebar
- **WHEN** a section heading is wider than the available sidebar space
- **THEN** its index label remains on one line, ends in an ellipsis, and does not overlap the About page content

#### Scenario: Long heading in the mobile contents panel
- **WHEN** a section heading is wider than the available mobile contents panel
- **THEN** its index label remains on one line, ends in an ellipsis, and stays within the panel

### Requirement: Full section labels are available on hover and keyboard focus
The section index SHALL expose the complete current-language heading in a tooltip without changing the index layout.

#### Scenario: Point to a truncated label
- **WHEN** a visitor hovers over a truncated parent or nested label
- **THEN** a tooltip shows that heading in full

#### Scenario: Focus a truncated label with a keyboard
- **WHEN** a visitor reaches a truncated parent or nested label using the keyboard
- **THEN** the complete heading is visibly available while the label has keyboard focus

#### Scenario: Change the interface language
- **WHEN** a visitor changes the interface language
- **THEN** the truncated label and its tooltip use the heading in the newly active language

### Requirement: Label truncation preserves section-index behavior
Truncating a label SHALL NOT change the section index's active-item indication, parent expansion, scrolling, or navigation behavior.

#### Scenario: Navigate using a truncated label
- **WHEN** a visitor activates a parent or nested index item whose label is truncated
- **THEN** it navigates to the same section and preserves the existing active-item and parent-expansion behavior
