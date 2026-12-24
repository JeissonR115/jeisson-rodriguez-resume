# Spec Delta

## MODIFIED Requirements

### Requirement: Project cards provide localized project details
The projects page SHALL display each selected project's name, a concise
problem statement, verified implemented functionality, contributor role, and
localized interactive technology labels. Descriptions SHALL distinguish
implemented behavior from planned work and SHALL NOT claim unverified features
or results.

#### Scenario: View project details in Spanish
- **WHEN** a visitor selects Spanish on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their Spanish names and descriptions, including their problem, verified features, contributor role or a pending marker, and localized technology labels that can be activated to inspect the related skill

#### Scenario: View project details in English
- **WHEN** a visitor selects English on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their English names and descriptions, including their problem, verified features, contributor role or a pending marker, and localized technology labels that can be activated to inspect the related skill

## ADDED Requirements

### Requirement: Project technology labels reveal skill evidence
Each project technology label SHALL open the shared skill detail behavior and associate the project with that skill's derived provenance.

#### Scenario: Select a technology from a project card
- **WHEN** a visitor activates a technology label on a project card
- **THEN** the detail view shows the localized skill name, the project example or `[PENDIENTE]`, and a provenance entry linking back to that project

#### Scenario: Open a project technology from elsewhere
- **WHEN** a visitor opens a skill that is related to a project from Home, About, Experience, Education, or Skills
- **THEN** the detail view lists that project with a link to its corresponding card

#### Scenario: View project technology evidence in either language
- **WHEN** a visitor switches between Spanish and English
- **THEN** project technology labels, detail text, and project names use the active language while `[PENDIENTE]` remains exact
