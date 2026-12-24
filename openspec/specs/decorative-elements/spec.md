# Decorative Elements Specification

## Purpose

Provides a reusable decorative visual language for portfolio pages while
keeping content, navigation, and interactive controls independent from
presentation.

## Requirements

### Requirement: Decorative components expose typed visual options
Reusable decorative components SHALL expose typed options for their applicable
variant, size, color, and animation state.

#### Scenario: Configure a decorative element
- **WHEN** a page uses a decorative component with supported visual options
- **THEN** the component renders the selected variant, size, color, and animation state

### Requirement: Code symbols render as decorative monospaced glyphs
Code-symbol decorations SHALL support braces, brackets, angle brackets, paired
tags, parentheses, semicolons, comments, and arrow tokens without localized
copy.

#### Scenario: Select a code-symbol variant
- **WHEN** a page selects a supported code-symbol variant
- **THEN** the selected symbol is rendered in a monospaced style without requiring a translation entry

### Requirement: Section dividers provide code-themed variants
Section dividers SHALL provide brace, section-tag, and comment-line variants
that can separate or mark page sections.

#### Scenario: Render a section divider
- **WHEN** a section uses a configured divider variant
- **THEN** the matching visual divider appears between or beside its content without replacing its heading

### Requirement: Decorative figures support 2D and 3D forms
Figure decorations SHALL support circles, dotted grids, diagonal lines,
outlined or gradient geometry, cubes, wireframe spheres, rings, and pyramids.
Three-dimensional figures SHALL preserve their intended shape and visible faces
in supported browsers, including Firefox.

#### Scenario: Choose a figure form
- **WHEN** a page requests a supported 2D or 3D figure variant
- **THEN** the requested 2D or 3D form is rendered using the configured visual options

#### Scenario: View a cube in Firefox
- **WHEN** a visitor views a decorative cube in Firefox
- **THEN** its 3D faces remain visible as a cube rather than collapsing into a flat shape

### Requirement: Decorative backgrounds provide subtle scroll parallax
Decorative backgrounds SHALL provide subtle dot or grid patterns and optional
floating code symbols whose visual offset responds to page scrolling without
changing the content layout.

#### Scenario: Scroll a decorated page
- **WHEN** a visitor scrolls a page with an enabled decorative background
- **THEN** its decorative layers move subtly at different rates while page content retains its normal position and interaction

### Requirement: Portfolio pages apply decorations consistently
The Home hero, About and Projects section headings, About and Projects
separators, and project cards SHALL use the reusable decorations without
changing existing content, routes, or project actions.

#### Scenario: View the decorated Home hero
- **WHEN** a visitor opens Home
- **THEN** its hero uses the shared decorative style without changing its existing copy or actions

#### Scenario: View decorated About and Projects pages
- **WHEN** a visitor opens About or Projects
- **THEN** section markers, separators, and card details use the shared decorative style while existing headings and project behavior remain intact

### Requirement: ScoreDots remains purely ornamental
ScoreDots SHALL render a configurable dot motif for visual details and SHALL
NOT represent or imply a score, rating, or skill level.

#### Scenario: Render ScoreDots in a card
- **WHEN** a card displays ScoreDots
- **THEN** the dots appear only as decoration and expose no score value or rating meaning

### Requirement: Decorations do not interfere with accessibility or interaction
Decorative elements SHALL be hidden from assistive technology and SHALL NOT
intercept pointer or keyboard interaction with page content or controls.

#### Scenario: Navigate decorated content
- **WHEN** a visitor uses links, carousel controls, modals, or the floating action button on a decorated page
- **THEN** decorations do not capture input or change the controls' existing behavior

### Requirement: Motion and figure size respect user and viewport preferences
Decorative animations and scroll parallax SHALL be disabled when reduced motion
is requested, and 3D figures SHALL be reduced or hidden on mobile viewports.

#### Scenario: Reduced motion is enabled
- **WHEN** the visitor requests reduced motion
- **THEN** decorative rotation, floating, and scroll parallax remain still

#### Scenario: View on a mobile viewport
- **WHEN** a decorated page is displayed on a mobile viewport
- **THEN** 3D figures use a reduced size or are hidden without causing horizontal overflow

### Requirement: Decorative cubes can show programming glyphs on every face
Decorative cubes SHALL display a programming-related glyph on each of their six faces when used as a code-themed visual.

#### Scenario: View a code-themed cube
- **WHEN** a visitor views a code-themed decorative cube
- **THEN** each of its six faces displays a distinct, legible programming glyph

#### Scenario: Assistive technology encounters a code-themed cube
- **WHEN** assistive technology reads a page containing a code-themed decorative cube
- **THEN** it skips the cube and its glyphs as decorative content
