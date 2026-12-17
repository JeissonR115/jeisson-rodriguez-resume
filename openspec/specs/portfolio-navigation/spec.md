# Portfolio Navigation Specification

## Purpose

Portfolio navigation helps visitors reach the developer's experience,
education, certificates, and skills directly while keeping About useful as a
non-empty overview of the profile.

## Requirements

### Requirement: Primary navigation exposes localized portfolio destinations
The primary navigation SHALL provide localized destinations for Home, About,
Experience, Education and certificates, Skills, and Projects in Spanish and
English.

#### Scenario: Navigate from the desktop menu in Spanish
- **WHEN** a visitor uses the primary navigation with Spanish active
- **THEN** the menu shows the Spanish labels and each destination opens its corresponding page

#### Scenario: Navigate from the mobile menu in English
- **WHEN** a visitor opens the mobile navigation with English active
- **THEN** the menu shows the English labels and each destination opens its corresponding page

### Requirement: About remains a useful overview and section hub
The About page SHALL retain a localized profile introduction and provide clear
links to the Experience, Education and certificates, and Skills pages.

#### Scenario: Visit the About overview
- **WHEN** a visitor opens About in either supported language
- **THEN** the page shows profile information and visible links to all three detail pages

### Requirement: Portfolio section destinations preserve their content
The Experience, Education and certificates, and Skills destinations SHALL show
the corresponding existing portfolio content in the active language, with a
clear page heading.

#### Scenario: Open a section from the menu or About overview
- **WHEN** a visitor opens one of the three section destinations
- **THEN** the matching section content is shown in the selected language under a page-level heading
