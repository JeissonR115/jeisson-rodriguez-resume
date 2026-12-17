# Accessibility Specification

## Purpose

Makes portfolio content and controls perceivable and operable for visitors
using assistive technology, keyboard navigation, or either color theme.

## Requirements

### Requirement: Each route exposes one primary heading
Each portfolio route SHALL expose exactly one meaningful level-one heading that identifies its page.

#### Scenario: Navigate between portfolio routes
- **WHEN** a visitor opens Home, About, or Projects
- **THEN** the active route exposes exactly one meaningful `h1` and the remaining headings follow a logical hierarchy

### Requirement: Interactive controls are keyboard-operable and visibly focused
All interactive controls SHALL be reachable and operable using a keyboard and SHALL show a visible focus indicator.

#### Scenario: Navigate the site without a pointer
- **WHEN** a visitor uses Tab and the applicable activation keys
- **THEN** navigation, language/theme controls, project links, and carousel controls can be reached and operated with a visible focus state

### Requirement: Carousel and menu controls have localized accessible names
The mobile menu and each carousel navigation control SHALL expose a meaningful accessible name in the active language.

#### Scenario: Use carousel controls with assistive technology
- **WHEN** a visitor focuses a carousel previous, next, or position control
- **THEN** its accessible name identifies the action and, for a position control, the relevant item

#### Scenario: Use the mobile menu in English and Spanish
- **WHEN** a visitor opens the mobile navigation in either supported language
- **THEN** the menu toggle's accessible name is localized and its expanded state is conveyed

### Requirement: Text and control contrast meets WCAG AA
Text and essential controls SHALL meet WCAG AA contrast thresholds in both light and dark themes.

#### Scenario: Check normal and large text contrast
- **WHEN** contrast is measured in either theme
- **THEN** normal text has at least 4.5:1 contrast and large text has at least 3:1 contrast against its background

#### Scenario: Check essential control contrast
- **WHEN** focus indicators and essential control boundaries are measured in either theme
- **THEN** they have at least 3:1 contrast against adjacent colors
