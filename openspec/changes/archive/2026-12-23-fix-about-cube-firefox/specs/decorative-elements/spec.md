# Spec Delta

## MODIFIED Requirements

### Requirement: Decorative figures support 2D and 3D forms
Figure decorations SHALL support circles, dotted grids, diagonal lines,
outlined or gradient geometry, cubes, wireframe spheres, rings, and pyramids.
Three-dimensional figures SHALL preserve their intended shape and visible faces
in supported browsers, including Firefox.

#### Scenario: Choose a figure form
- **WHEN** a page requests a supported 2D or 3D figure variant
- **THEN** the requested form is rendered using the configured visual options

#### Scenario: View a cube in Firefox
- **WHEN** a visitor views a decorative cube in Firefox
- **THEN** its 3D faces remain visible as a cube rather than collapsing into a flat shape

## ADDED Requirements

### Requirement: Decorative cubes can show programming glyphs on every face
Decorative cubes SHALL display a programming-related glyph on each of their six faces when used as a code-themed visual.

#### Scenario: View a code-themed cube
- **WHEN** a visitor views a code-themed decorative cube
- **THEN** each of its six faces displays a distinct, legible programming glyph

#### Scenario: Assistive technology encounters a code-themed cube
- **WHEN** assistive technology reads a page containing a code-themed decorative cube
- **THEN** it skips the cube and its glyphs as decorative content
