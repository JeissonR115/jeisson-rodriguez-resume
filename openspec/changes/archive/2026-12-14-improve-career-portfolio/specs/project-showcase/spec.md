# Spec Delta

## MODIFIED Requirements

### Requirement: Project cards provide localized project details
The projects page SHALL display each selected project's name, a concise problem statement, verified implemented functionality, contributor role, and technology labels in the active supported language. Descriptions SHALL distinguish implemented behavior from planned work and SHALL NOT claim unverified features or results.

#### Scenario: View project details in Spanish
- **WHEN** a visitor selects Spanish on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their Spanish names and descriptions, including their problem, verified features, contributor role or a pending marker, and technology labels

#### Scenario: View project details in English
- **WHEN** a visitor selects English on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their English names and descriptions, including their problem, verified features, contributor role or a pending marker, and technology labels

## ADDED Requirements

### Requirement: Project cards disclose demo availability
Each selected project card SHALL identify whether a live demo is available and SHALL provide its source repository link.

#### Scenario: OpenGarageFlow has no live demo
- **WHEN** a visitor views the OpenGarageFlow card
- **THEN** the card states in the active language that no demo is currently available and provides the source repository link without a demo action

### Requirement: Project selection reflects portfolio relevance
The primary project list SHALL prioritize OpenGarageFlow, show Keepy Uppy as secondary, and present the portfolio source outside the project cards.

#### Scenario: Browse selected projects
- **WHEN** a visitor opens the projects page
- **THEN** OpenGarageFlow appears before Keepy Uppy and the portfolio itself is not presented as a featured project

#### Scenario: Inspect the portfolio source
- **WHEN** a visitor wants to inspect the site source
- **THEN** a link is available in a localized “About this site” section

### Requirement: OpenGarageFlow card describes only verified working behavior
The OpenGarageFlow card SHALL describe only behavior verified in the public repository and SHALL identify its current early-development status.

#### Scenario: Review OpenGarageFlow features
- **WHEN** a visitor reads the OpenGarageFlow card
- **THEN** it may describe company registration, sign-in, workspace context, and team-member creation, but does not present planned work-order, inventory, customer, or vehicle write operations as implemented
