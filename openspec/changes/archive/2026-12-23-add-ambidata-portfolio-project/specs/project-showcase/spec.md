# Spec Delta

## ADDED Requirements

### Requirement: Ambidata appears as a localized academic project
The projects page SHALL present Ambidata in Spanish and English as a collaborative academic project completed around April 2024, with JavaScript and its learning context clearly distinguished from the candidate's current skill level.

#### Scenario: Review Ambidata in Spanish
- **WHEN** a visitor views Ambidata in Spanish
- **THEN** its description identifies it as a collaborative academic project made while learning React, Express, and Chart.js, and shows its configured screenshots

#### Scenario: Review Ambidata in English
- **WHEN** a visitor views Ambidata in English
- **THEN** its description identifies it as a collaborative academic project made while learning React, Express, and Chart.js, and shows its configured screenshots

### Requirement: Ambidata exposes its available source and video links
The Ambidata project card SHALL offer localized links to both supplied source repositories and the supplied YouTube video, and SHALL NOT present a live demo action when none is available.

#### Scenario: Open Ambidata resources in Spanish
- **WHEN** a visitor views Ambidata in Spanish
- **THEN** the card provides links to both GitHub repositories and the YouTube video with Spanish action labels, and has no live demo action

#### Scenario: Open Ambidata resources in English
- **WHEN** a visitor views Ambidata in English
- **THEN** the card provides links to both GitHub repositories and the YouTube video with English action labels, and has no live demo action

### Requirement: Ambidata connects to its related academic experience
The Ambidata project card SHALL provide a localized path to the corresponding academic experience entry, and the experience entry SHALL provide a localized path back to the project.

#### Scenario: Navigate from Ambidata to its experience
- **WHEN** a visitor activates the related-experience link on the Ambidata card
- **THEN** the experience page opens at the Ambidata academic experience entry in the active language

#### Scenario: Navigate from the experience to Ambidata
- **WHEN** a visitor activates the related-project link in the Ambidata experience entry
- **THEN** the projects page opens at the Ambidata project card in the active language
