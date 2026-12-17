# Spec Delta

## ADDED Requirements

### Requirement: Skill detail controls and panel support accessible keyboard use
Skill chips and inline technology mentions SHALL be localized, named, focusable buttons connected to the detail panel, and the open panel SHALL expose dialog semantics, contain keyboard focus, and restore focus when closed.

#### Scenario: Navigate skill controls with a keyboard
- **WHEN** a visitor tabs to a skill chip or inline technology mention
- **THEN** it has a visible focus indicator, an accessible localized name, and its expanded state and controlled panel are conveyed

#### Scenario: Open and navigate the skill detail panel
- **WHEN** a visitor opens a skill detail panel
- **THEN** focus moves into the modal dialog and Tab and Shift+Tab remain within it

#### Scenario: Close the skill detail panel
- **WHEN** a visitor presses Escape or activates the backdrop
- **THEN** the panel closes and focus returns to the skill chip that opened it

#### Scenario: Animate a normal close
- **WHEN** a visitor closes the skill detail panel without requesting reduced motion
- **THEN** the panel fades and shifts subtly from right to left before it is removed

#### Scenario: Follow reduced-motion preference
- **WHEN** a visitor requests reduced motion
- **THEN** the skill detail panel opens and closes without non-essential transition animation
