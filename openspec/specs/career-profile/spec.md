# Career Profile Specification

## Purpose

The career profile presents the candidate's confirmed education and selected
credentials, and lets visitors inspect or download the CV and supporting
certificates.

## Requirements

### Requirement: Career profile shows confirmed education and credentials
The career profile SHALL present the confirmed graduation period and selected ten
credentials plus six completed Platzi courses with localized titles, issuers,
completion dates, and available credential links.

#### Scenario: View education and credentials in Spanish
- **WHEN** a visitor views the career profile in Spanish
- **THEN** the graduation period is shown as noviembre de 2026, the diploma is expected a principios de 2027, and the ten existing credentials plus six Platzi courses have Spanish titles and confirmed dates

#### Scenario: View education and credentials in English
- **WHEN** a visitor views the career profile in English
- **THEN** the graduation period is shown as November 2026, the diploma is expected in early 2027, and the ten existing credentials plus six Platzi courses have English titles and confirmed dates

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
- **WHEN** a visitor activates a credential with a supplied URL
- **THEN** its document preview and direct credential actions remain available and any external tab uses `noopener noreferrer`

#### Scenario: Open a supplied Platzi course diploma
- **WHEN** a visitor activates one of the six supplied Platzi course diplomas
- **THEN** the supplied Platzi URL opens in a new tab with `noopener noreferrer` and no missing preview or fabricated download is shown

#### Scenario: View a credential with missing details
- **WHEN** a credential has no supplied date or URL
- **THEN** its title and any available details remain visible, while unavailable details and actions are omitted; no fabricated or unrelated link or pending marker is shown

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

### Requirement: Home highlights projects and the CV
The home hero SHALL emphasize project browsing and CV access as its two primary actions while retaining email contact as a secondary link.

#### Scenario: View the home hero
- **WHEN** a visitor views Home in either supported language
- **THEN** “Ver proyectos” and “Ver y descargar CV” (or their English equivalents) are the two primary actions and email contact is not styled as another primary action

### Requirement: Mectronics experience displays at most eight skill labels per role
Each Mectronics role SHALL show no more than eight skill labels, selected from its existing linked skills.

#### Scenario: View the practitioner role
- **WHEN** a visitor views the Practicante role
- **THEN** its displayed skill labels include the listed support technologies and work, and the total does not exceed eight

#### Scenario: View the junior developer role
- **WHEN** a visitor views the junior developer role
- **THEN** its displayed skill labels prioritize the confirmed backend, database, frontend, REST API, and WCF migration technologies and the total does not exceed eight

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
Selecting a skill SHALL show supplied examples and a derived list of related experiences, studies, projects, and certificates, omitting unavailable examples and their labels.

#### Scenario: Select a skill with a supplied example
- **WHEN** a visitor selects React or REST APIs in the Mectronics junior developer experience
- **THEN** the detail view shows the supplied Tablero de Control Web example in the active language, describing reusable frontend components and the generalized fleet-monitoring view and query endpoints without confidential employer details or invented metrics

#### Scenario: Select a skill without an example
- **WHEN** a visitor selects a skill whose example for that experience, study, or project is null
- **THEN** the detail view shows its context and available provenance without an example label, empty example section, or pending marker

#### Scenario: Inspect where a skill was learned or used
- **WHEN** a visitor opens any skill detail view
- **THEN** the view lists every related experience, study, and project plus certificates linked to those studies, with links to the corresponding entries

#### Scenario: Select a named skill in Home or About
- **WHEN** a visitor activates a technology or skill name in Home or About
- **THEN** the shared detail view opens for its canonical skill and shows its related contexts and certificates

#### Scenario: View examples in English
- **WHEN** a visitor using English opens a skill detail view
- **THEN** supplied examples use English, and unavailable examples and their labels are omitted

### Requirement: Skill details open consistently across career sections
Skill chips and named technology or skill mentions in Home, About, Experience, Education, and Skills SHALL open the same detail behavior for the selected canonical skill.

#### Scenario: Select a skill from Education
- **WHEN** a visitor selects a skill chip on a degree or course entry
- **THEN** its detail view shows that study's supplied example, when available, and the derived learning history for the skill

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

### Requirement: Localized career text follows the active language
Localized career-profile text SHALL update when the visitor changes the active language, even when the translation key and component inputs remain unchanged.

#### Scenario: Switch language on the education page
- **WHEN** a visitor changes language while viewing education titles or certificate descriptions
- **THEN** all visible localized text reflects the newly selected language without requiring navigation or a page reload

#### Scenario: Switch language on other skill-aware text
- **WHEN** a visitor changes language while a skill-aware translated description is visible
- **THEN** the full text and its translated surrounding content reflect the newly selected language while preserving the skill mentions

