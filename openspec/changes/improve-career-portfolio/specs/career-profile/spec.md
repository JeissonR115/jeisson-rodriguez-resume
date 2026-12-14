# Spec Delta

## Purpose

Presents accurate, localized career information and evidence so visitors can assess the candidate's experience, education, skills, credentials, and next contact steps.

## ADDED Requirements

### Requirement: Career identity and education are accurate and localized
The profile SHALL identify Jeisson as a software developer and software-engineering graduate whose diploma is in process, in each supported language.

#### Scenario: View the profile in Spanish
- **WHEN** a visitor opens the profile in Spanish
- **THEN** the role and education state identify a software developer and graduate with the diploma in process, not an unverified professional title

#### Scenario: View the profile in English
- **WHEN** a visitor opens the profile in English
- **THEN** the role and education state communicate the same confirmed status in English

### Requirement: Work history preserves role chronology and confidentiality
The profile SHALL show the Mectronics support and junior developer positions separately with the supplied date ranges, generalized contributions, and no fabricated metrics or confidential employer details.

#### Scenario: Review Mectronics work history
- **WHEN** a visitor reads the experience section
- **THEN** the support/practicum position is shown for December 2024 through June 2025 and the junior developer position for June 2025 through July 2026, with the first official title marked pending confirmation

#### Scenario: Review generalized project contributions
- **WHEN** a visitor reads the junior developer contribution
- **THEN** it describes reusable interface components and a fleet-monitoring dashboard plus related query/API work without naming internal systems, exposing confidential details, or inventing metrics

### Requirement: Technical skills communicate evidence rather than self-scores
The skills section SHALL replace numeric proficiency scores with localized evidence-context labels and show no more than four soft skills.

#### Scenario: Review technical skill evidence
- **WHEN** a visitor views the skills section
- **THEN** skills are grouped using labels such as professional experience, personal projects, or learning, and no score out of ten is displayed

### Requirement: Selected credentials have clear issuers and safe links
The education section SHALL show the supplied credentials grouped by relevance, localize their titles, and expose only direct credential links that are available.

#### Scenario: Open a supplied credential
- **WHEN** a visitor activates a credential with a supplied URL
- **THEN** the direct credential resource opens in a new tab with `noopener noreferrer`

#### Scenario: View a credential with missing details
- **WHEN** a credential has no supplied date or URL
- **THEN** its missing detail remains marked pending and the visitor is not sent to a fabricated or unrelated link

### Requirement: Visitors can contact the candidate and access an available CV
The home page SHALL provide a direct contact action and a CV control that becomes a download action only when the public CV asset exists.

#### Scenario: Download the supplied CV
- **WHEN** the public CV PDF is present
- **THEN** the home page exposes a working download action for that file

#### Scenario: CV PDF is not yet available
- **WHEN** no CV PDF has been supplied
- **THEN** the site marks the CV asset pending, shows a disabled localized CV control, and does not render a broken download target

#### Scenario: Contact the candidate
- **WHEN** a visitor activates the contact action
- **THEN** it opens the configured email contact
