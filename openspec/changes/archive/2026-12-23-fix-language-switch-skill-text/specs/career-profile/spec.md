# Spec Delta

## ADDED Requirements

### Requirement: Localized career text follows the active language
Localized career-profile text SHALL update when the visitor changes the active language, even when the translation key and component inputs remain unchanged.

#### Scenario: Switch language on the education page
- **WHEN** a visitor changes language while viewing education titles or certificate descriptions
- **THEN** all visible localized text reflects the newly selected language without requiring navigation or a page reload

#### Scenario: Switch language on other skill-aware text
- **WHEN** a visitor changes language while a skill-aware translated description is visible
- **THEN** the full text and its translated surrounding content reflect the newly selected language while preserving the skill mentions
