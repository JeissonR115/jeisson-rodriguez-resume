# Spec Delta

## MODIFIED Requirements

### Requirement: Career profile shows confirmed education and credentials
The career profile SHALL present the confirmed graduation period and selected ten credentials plus six completed Platzi courses with localized titles, issuers, completion dates, and available credential links.

#### Scenario: View education and credentials in Spanish
- **WHEN** a visitor views the career profile in Spanish
- **THEN** the graduation period is shown as noviembre de 2026, the diploma is expected a principios de 2027, and the ten existing credentials plus six Platzi courses have Spanish titles and confirmed dates

#### Scenario: View education and credentials in English
- **WHEN** a visitor views the career profile in English
- **THEN** the graduation period is shown as November 2026, the diploma is expected in early 2027, and the ten existing credentials plus six Platzi courses have English titles and confirmed dates

### Requirement: Career identity and education are accurate and localized
The profile SHALL identify Jeisson Felipe Rodríguez as a software developer focused on backend development and a Software Development Engineering graduate whose diploma is in process and expected in early 2027.

#### Scenario: View the profile in Spanish
- **WHEN** a visitor opens the profile in Spanish
- **THEN** the name is Jeisson Felipe Rodríguez, the role presents him as a software developer focused on backend development, and the education state says the diploma is in trámite with delivery expected a principios de 2027

#### Scenario: View the profile in English
- **WHEN** a visitor opens the profile in English
- **THEN** the name is Jeisson Felipe Rodríguez, the role presents him as a backend-focused software developer, and the education state says the diploma is in process with delivery expected in early 2027

### Requirement: Work history preserves role chronology and confidentiality
The profile SHALL show the Mectronics work periods separately, present the second role by its performed Junior Developer function, clarify its contractual title, and describe only confirmed contributions without fabricated metrics or confidential employer details.

#### Scenario: Review Mectronics work history
- **WHEN** a visitor reads the experience section
- **THEN** the Practicante position is shown for December 2024 through June 2025 and the second period is headed Desarrollador Junior for June 2025 through July 2026 with a nearby note that the contractual title was Analista de Soporte de Aplicaciones

#### Scenario: Review generalized project contributions
- **WHEN** a visitor reads the junior developer contribution
- **THEN** it describes the confirmed backend and frontend work, reusable interface components, fleet-monitoring screen, and query endpoints without exposing internal names or details

#### Scenario: Review the overall Mectronics role
- **WHEN** a visitor reads the About summary
- **THEN** the continuous software-development trajectory from December 2024 through July 2026 is clear, while both periods and the second contractual title remain accurately distinguishable

#### Scenario: A fleet metric is not cleared for publication
- **WHEN** the exact bus count cannot be verified as public and permitted
- **THEN** public text describes the fleet endpoints without the numerical count

### Requirement: Technical skills communicate evidence rather than self-scores
The skills section SHALL show no more than four soft skills, avoid numeric proficiency scores, and distinguish evidence from professional experience, academic or personal projects, and formal learning using the related records.

#### Scenario: Review technical skill evidence
- **WHEN** a visitor views the skills section
- **THEN** each displayed skill shows its applicable evidence source or sources derived from its linked experience, education, and project records

#### Scenario: A skill has more than one source
- **WHEN** a skill is linked to professional work and formal learning
- **THEN** both sources are represented without duplicating the skill as unrelated entries

#### Scenario: Review requested personal-project technologies
- **WHEN** a visitor views technical skill evidence
- **THEN** Next.js, NestJS, and PostgreSQL are associated with personal projects

### Requirement: Selected credentials have clear issuers and safe links
The education section SHALL show the supplied credentials and completed courses grouped by relevance, localize their titles and dates, and expose only supplied direct links using safe external-link behavior.

#### Scenario: Open a supplied credential
- **WHEN** a visitor activates one of the ten existing credentials with a supplied Drive URL
- **THEN** its document preview and direct credential actions remain available and any external tab uses `noopener noreferrer`

#### Scenario: Open a supplied Platzi course diploma
- **WHEN** a visitor activates one of the six supplied Platzi course diplomas
- **THEN** the supplied Platzi URL opens in a new tab with `noopener noreferrer` and no missing preview or fabricated download is shown

#### Scenario: View a credential with missing details
- **WHEN** a credential has no supplied date or URL
- **THEN** its title and any available details remain visible, while unavailable details and actions are omitted; no fabricated or unrelated link or pending marker is shown

## ADDED Requirements

### Requirement: Career profile shows current employment availability
The About profile SHALL show the candidate's confirmed current availability for work in each supported language.

#### Scenario: View availability in Spanish or English
- **WHEN** a visitor views the About profile
- **THEN** the localized availability message indicates that Jeisson is currently available for work

### Requirement: Career skills show contextual examples and learning provenance
Selecting a skill SHALL show the localized example for the selected experience, education, or project and list every linked context; a context with no supplied example SHALL omit its example label and pending marker.

#### Scenario: Open a skill with a supplied context example
- **WHEN** a visitor selects a skill from an experience, study, or project
- **THEN** the detail panel shows that context's supplied example in the active language and links to its related learning contexts

#### Scenario: Open a confirmed skill without a concrete example
- **WHEN** a skill is confirmed but its record contains only a confirmation and no example text
- **THEN** the context remains linked to the skill and the detail panel omits its example label and pending marker

#### Scenario: Open a skill from formal learning
- **WHEN** a visitor selects a skill linked to a Platzi course
- **THEN** the detail panel lists the course as a learning source and exposes its supplied diploma URL

### Requirement: Education displays the confirmed diploma timeline
The education section SHALL distinguish the completed study period from the pending administrative delivery of the engineering diploma.

#### Scenario: Review the engineering degree status
- **WHEN** a visitor views the Software Development Engineering record
- **THEN** the study period ends in November 2026 and the diploma is shown as in process with an expected delivery in early 2027, without inventing a specific day or month
