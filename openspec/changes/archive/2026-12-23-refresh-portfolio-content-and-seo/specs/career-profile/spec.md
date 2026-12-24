# Spec Delta

## MODIFIED Requirements

### Requirement: Career profile shows confirmed education and credentials
The career profile SHALL present the confirmed graduation period and selected credentials with localized titles, issuers, and dates.

#### Scenario: View education and credentials in Spanish
- **WHEN** a visitor views the career profile in Spanish
- **THEN** the software-development engineering degree is titled “Ingeniería de Desarrollo de Software”, its completion and diploma status are shown separately, and the Certiport JavaScript, Master en React, JavaScript (React), and Backend con Java credentials appear first with their available titles, issuers, and dates

#### Scenario: View education and credentials in English
- **WHEN** a visitor views the career profile in English
- **THEN** the degree title, completion and diploma status, and four featured credentials' titles, issuers, and dates are localized in English and appear before the remaining credentials

#### Scenario: Expand additional credentials
- **WHEN** a visitor activates “Ver más” or its English equivalent
- **THEN** the remaining credentials become visible, and the control exposes its expanded state and can collapse the list again

### Requirement: Career identity and education are accurate and localized
The profile SHALL identify Jeisson as a software developer and software-engineering graduate whose diploma is in process, in each supported language.

#### Scenario: View the profile in Spanish
- **WHEN** a visitor opens the profile in Spanish
- **THEN** the role and education state identify a software developer and graduate with the diploma in process, not an unverified professional title, and education shows “Culminada en noviembre de 2026. Diploma en trámite” below the degree title

#### Scenario: View the profile in English
- **WHEN** a visitor opens the profile in English
- **THEN** the role and education state communicate the same confirmed status in English, with completion and diploma state below the degree title

### Requirement: Work history preserves role chronology and confidentiality
The profile SHALL show the Mectronics support and junior developer positions separately with the supplied date ranges, generalized contributions, and no fabricated metrics or confidential employer details.

#### Scenario: Review Mectronics work history
- **WHEN** a visitor reads the experience section
- **THEN** the Practicante position is shown for December 2024 through June 2025 and the “Desarrollador de Software Junior” position for June 2025 through July 2026

#### Scenario: Review generalized project contributions
- **WHEN** a visitor reads the junior developer contribution
- **THEN** the contribution describes reusable interface components, a fleet-monitoring dashboard, related query/API work, and participation in the WCF-to-microservices migration on .NET 8 without the contractual-title clarification, the phrase “without metrics or internal information”, fabricated metrics, or confidential details

### Requirement: Technical skills communicate evidence rather than self-scores
The skills section SHALL replace numeric proficiency scores with localized evidence-context labels and show no more than four soft skills.

#### Scenario: Review technical skill evidence
- **WHEN** a visitor views the skills section
- **THEN** skills are grouped using labels such as professional experience, personal projects, or learning, and no score out of ten is displayed

#### Scenario: Review requested personal-project technologies
- **WHEN** a visitor views technical skill evidence
- **THEN** Next.js, NestJS, and PostgreSQL are associated with personal projects

## ADDED Requirements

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
