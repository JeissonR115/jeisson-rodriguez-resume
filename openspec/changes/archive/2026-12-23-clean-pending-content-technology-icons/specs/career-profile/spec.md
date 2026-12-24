# Spec Delta

## MODIFIED Requirements

### Requirement: Technical skills communicate evidence rather than self-scores

The skills section SHALL replace numeric proficiency scores with localized evidence-context labels and show no more than four soft skills.

#### Scenario: Review technical skill evidence

- **WHEN** a visitor views the skills section
- **THEN** skills are grouped using labels such as professional experience, personal projects, or learning, and no score out of ten is displayed

#### Scenario: Review requested personal-project technologies
- **WHEN** a visitor views technical skill evidence
- **THEN** Next.js, NestJS, and PostgreSQL are associated with personal projects

### Requirement: Selected credentials have clear issuers and safe links

The education section SHALL show the supplied credentials grouped by relevance, localize their titles, and expose only direct credential links that are available.

#### Scenario: Open a supplied credential

- **WHEN** a visitor activates a credential with a supplied URL
- **THEN** the direct credential resource opens in a new tab with `noopener noreferrer`

#### Scenario: View a credential with missing details

- **WHEN** a credential has no supplied date or URL
- **THEN** its title and any available details remain visible, while the unavailable detail and its action are omitted; no fabricated or unrelated link or pending marker is shown

### Requirement: Visitors can contact the candidate and access an available CV

The home page SHALL provide a direct contact action and a CV control that becomes a download action only when the public CV asset exists.

#### Scenario: Download the supplied CV

- **WHEN** the public CV PDF is present
- **THEN** the home page exposes a working download action for that file

#### Scenario: CV PDF is not yet available

- **WHEN** no CV PDF has been supplied
- **THEN** the CV control is omitted and no broken download target or pending marker is rendered

#### Scenario: Contact the candidate

- **WHEN** a visitor activates the contact action
- **THEN** it opens the configured email contact

## ADDED Requirements

### Requirement: Missing skill details are omitted

The skills detail panel SHALL omit unavailable examples and their section labels, without showing a pending marker.

#### Scenario: Skill context has no example

- **WHEN** a visitor opens a skill context whose example is absent
- **THEN** the panel shows the context and any available provenance details without an example label, empty example section, or pending marker

#### Scenario: Skill has examples in some contexts only

- **WHEN** a visitor opens a skill linked to multiple contexts, some with examples and some without
- **THEN** examples appear only for contexts with supplied text and all linked contexts with available labels remain discoverable

### Requirement: Skill provenance is consolidated and navigable

The skill detail panel SHALL show each distinct learning or use context once with a localized title, an internal link when a matching route exists, and a concise summary when available.

#### Scenario: Review repeated experience references

- **WHEN** a visitor opens a skill used in multiple roles at the same organization
- **THEN** each role appears once in a consistent format with its own link to the matching experience

#### Scenario: Review REST API provenance

- **WHEN** a visitor opens the REST APIs skill
- **THEN** its distinct Mectronics S.A., UNINPAHU, and Platzi contexts appear without a repeated skill title, and the Platzi credential link is included when configured

#### Scenario: Context has no summary or route

- **WHEN** a linked context has no summary or there is no matching in-app route
- **THEN** the panel omits the unavailable summary or link while retaining its available localized context title

### Requirement: Technology icons appear only in designated career views

Technology icons SHALL accompany mapped technical skills in Skills, Education, project technology labels, and the skill provenance detail panel; unmapped skills SHALL use a text-only fallback.

#### Scenario: View a mapped technical skill

- **WHEN** a visitor views a mapped technical skill in Skills, Education, or the skill detail panel
- **THEN** its icon appears alongside its localized name

#### Scenario: View a mapped project technology

- **WHEN** a visitor views a project technology with a mapped icon
- **THEN** its icon appears alongside its localized name in the project card

#### Scenario: View an unmapped skill or soft skill

- **WHEN** a skill has no mapped technology icon or is a soft skill
- **THEN** its localized name remains visible without a broken or misleading icon

#### Scenario: View another app section

- **WHEN** a visitor views Home, navigation, or another interface outside Skills, Education, project technology labels, and the skill detail panel
- **THEN** technology icons are not added to that interface
