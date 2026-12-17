# Spec Delta

## MODIFIED Requirements

### Requirement: Featured projects describe confirmed contributions
The project showcase SHALL present localized summaries of the candidate's confirmed contributions and current project status without implying unconfirmed solo ownership or completion.

#### Scenario: View featured contributions in Spanish
- **WHEN** a visitor views the featured projects in Spanish
- **THEN** OpenGarageFlow is described as a workshop-management project in early development with the candidate's confirmed setup and API contributions, and Keepy Uppy as a Godot 4 local multiplayer balloon game with movement, level-design, and CPU-opponent contributions

#### Scenario: View featured contributions in English
- **WHEN** a visitor views the featured projects in English
- **THEN** OpenGarageFlow is described as a workshop-management project in early development with the candidate's confirmed setup and API contributions, and Keepy Uppy as a Godot 4 local multiplayer balloon game with movement, level-design, and CPU-opponent contributions

#### Scenario: Describe OpenGarageFlow's confirmed work
- **WHEN** a visitor reads the OpenGarageFlow contribution
- **THEN** it may describe initial frontend setup in a monorepo, a NestJS and TypeScript REST API with modular structure, validation and Swagger documentation, and Prisma/PostgreSQL setup, only to the extent those details are verified in the public repository

#### Scenario: Describe Keepy Uppy as a work in progress
- **WHEN** a visitor reads the Keepy Uppy contribution
- **THEN** it describes the candidate's work on its 2D local multiplayer gameplay, movement, balloon interaction, level design, and CPU-controlled opponent without presenting the project as finished

#### Scenario: A contribution is not verifiable in the repository
- **WHEN** a supplied project claim cannot be confirmed against the public repository
- **THEN** the claim is omitted or left pending instead of being presented as implemented behavior
