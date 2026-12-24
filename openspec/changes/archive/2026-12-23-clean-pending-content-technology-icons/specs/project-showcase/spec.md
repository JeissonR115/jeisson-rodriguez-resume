# Spec Delta

## MODIFIED Requirements

### Requirement: Project cards provide localized project details

The projects page SHALL display each selected project's name, a concise
problem statement, verified implemented functionality, contributor role when
confirmed, and technology labels in the active supported language.
Descriptions SHALL distinguish implemented behavior from planned work and
SHALL NOT claim unverified features or results. Missing role or contribution
details SHALL be omitted without a pending marker.

#### Scenario: View project details in Spanish

- **WHEN** a visitor selects Spanish on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their Spanish names and descriptions, including their problem, verified features, confirmed contributor role when available, and technology labels; unconfirmed details and pending markers are omitted

#### Scenario: View project details in English

- **WHEN** a visitor selects English on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their English names and descriptions, including their problem, verified features, confirmed contributor role when available, and technology labels; unconfirmed details and pending markers are omitted

### Requirement: Project cards disclose demo availability

Each selected project card SHALL provide its source repository link and SHALL render a demo action only when a live demo URL is configured.

#### Scenario: OpenGarageFlow has no live demo

- **WHEN** a visitor views the OpenGarageFlow card
- **THEN** the source repository link remains available, and neither a demo action nor an unavailable-demo message is rendered

## ADDED Requirements

### Requirement: Project technology labels show mapped icons

Each project technology label SHALL show its mapped brand icon when a matching icon exists and SHALL retain its localized text in all cases.

#### Scenario: Project technology has a mapped icon

- **WHEN** a visitor views a project technology with a mapped brand icon
- **THEN** the icon appears beside the localized technology name in the project card

#### Scenario: Project technology has no mapped icon

- **WHEN** a visitor views a project technology without a mapped brand icon
- **THEN** its localized name remains visible without a broken or misleading icon
