# Spec Delta

## ADDED Requirements

### Requirement: Experiences and studies show their related skills
Each experience and study SHALL show its related skills as separate technical and soft groups using the localized names from the canonical skill catalog.

#### Scenario: Review a Mectronics experience
- **WHEN** a visitor opens either supplied Mectronics role
- **THEN** its assigned technical and soft skills appear in their respective groups, and skills reused in another entry retain the same identity and localized name

#### Scenario: Review Ambidata
- **WHEN** a visitor opens the Ambidata university project
- **THEN** its confirmed Node.js, Express, MongoDB, REST API, React, data-visualization, and teamwork skills appear in the appropriate groups without fabricated results or metrics

#### Scenario: Review a study
- **WHEN** a visitor opens a degree or course entry
- **THEN** its related technical and soft skills appear as separate groups, with linked certificates associated to the relevant study

### Requirement: Selecting a skill shows its example and derived learning history
Selecting a skill SHALL show the selected context's example or `[PENDIENTE]` and a derived list of related experiences, studies, projects, and certificates.

#### Scenario: Select a skill with a supplied example
- **WHEN** a visitor selects React or REST APIs in the Mectronics junior developer experience
- **THEN** the detail view shows the supplied Tablero de Control Web example in the active language, describing reusable frontend components and the generalized fleet-monitoring view and query endpoints without confidential employer details or invented metrics

#### Scenario: Select a skill without an example
- **WHEN** a visitor selects a skill whose example for that experience, study, or project is null
- **THEN** the detail view shows the exact `[PENDIENTE]` marker

#### Scenario: Inspect where a skill was learned or used
- **WHEN** a visitor opens any skill detail view
- **THEN** the view lists every related experience, study, and project plus certificates linked to those studies, with links to the corresponding entries

#### Scenario: Select a named skill in Home or About
- **WHEN** a visitor activates a technology or skill name in Home or About
- **THEN** the shared detail view opens for its canonical skill and shows its related contexts and certificates

#### Scenario: View a pending example in English
- **WHEN** a visitor using English opens a skill detail view whose example is null
- **THEN** the placeholder remains `[PENDIENTE]` while surrounding interface labels use English

### Requirement: Skill details open consistently across career sections
Skill chips and named technology or skill mentions in Home, About, Experience, Education, and Skills SHALL open the same detail behavior for the selected canonical skill.

#### Scenario: Select a skill from Education
- **WHEN** a visitor selects a skill chip on a degree or course entry
- **THEN** its detail view shows that study's example or `[PENDIENTE]` and the derived learning history for the skill

#### Scenario: Select a skill from the Skills section
- **WHEN** a visitor selects a technical or soft skill in the Skills section
- **THEN** its detail view shows all related experiences, studies, projects, and linked certificates

#### Scenario: Select a technology mention in Home
- **WHEN** a visitor activates a named technology in the Home introduction or technology labels
- **THEN** the shared skill detail view opens with the same localized name and provenance as other sections

#### Scenario: Select a technology mention in About
- **WHEN** a visitor activates a named technology in the About summary or highlights
- **THEN** the shared skill detail view opens with the same localized name and provenance as other sections

### Requirement: Standalone courses remain grouped with certificates
Education SHALL present standalone courses inside its existing certificates-and-courses group without creating a separate one-item subsection or implying that a course has a certificate document.

#### Scenario: View the Platzi course
- **WHEN** a visitor views Education
- **THEN** Backend with Node.js and Express appears as a plain Platzi course in the existing certificates-and-courses group, with its Node.js and Express skills and no certificate preview

### Requirement: Skill details adapt to screen size and preserve long text
The skill detail view SHALL appear as a side panel on desktop and a bottom sheet on mobile, and long text SHALL remain inspectable when visually truncated.

#### Scenario: Open skill details on desktop
- **WHEN** a visitor selects a skill at a desktop viewport
- **THEN** its details appear in a side panel with a smooth transition

#### Scenario: Open skill details on mobile
- **WHEN** a visitor selects a skill at a mobile viewport
- **THEN** its details appear in a bottom sheet without horizontal overflow

#### Scenario: Inspect long skill text
- **WHEN** a skill example or learning-history label exceeds its available space
- **THEN** the layout truncates the displayed text and provides a way to inspect its full value
