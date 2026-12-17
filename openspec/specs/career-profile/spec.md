# Career Profile Specification

## Purpose

The career profile presents the candidate's confirmed education and selected
credentials, and lets visitors inspect or download the CV and supporting
certificates.

## Requirements

### Requirement: Career profile shows confirmed education and credentials
The career profile SHALL present the confirmed graduation period and selected
credentials with localized titles, issuers, and dates.

#### Scenario: View education and credentials in Spanish
- **WHEN** a visitor views the career profile in Spanish
- **THEN** the graduation period is shown as noviembre de 2026 and all ten selected credentials have Spanish titles, issuers, and dates

#### Scenario: View education and credentials in English
- **WHEN** a visitor views the career profile in English
- **THEN** the graduation period is shown as November 2026 and all ten selected credentials have English titles, issuers, and dates

### Requirement: Visitors can preview and download career documents
The career profile SHALL let visitors preview each selected certificate and
the CV on demand, and provide access to download the complete document.

#### Scenario: Open a document preview
- **WHEN** a visitor activates a certificate or CV preview
- **THEN** the selected document opens in a dialog with a complete-document view and a download action

#### Scenario: Load previews on demand
- **WHEN** the career profile first loads
- **THEN** it does not fetch all ten certificate documents or the CV before a visitor requests a preview

#### Scenario: Preview document is loading
- **WHEN** a requested document has not finished loading
- **THEN** its preview shows a visible loading state until the document is ready or an error is reported

### Requirement: Document preview failures remain actionable
The career profile SHALL report a document preview failure and preserve a
direct path to open or download the document when the preview cannot load.

#### Scenario: Preview fails to load
- **WHEN** a requested certificate or CV preview fails
- **THEN** the dialog shows an error state and an available open or download action instead of an indefinite loading state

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
- **THEN** the Practicante position is shown for December 2024 through June 2025 and the junior developer position for June 2025 through July 2026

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
