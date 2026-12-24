# Project Showcase Specification

## Purpose

The project showcase presents selected work with localized descriptions,
relevant previews, and clear paths to try a live project or inspect its source.

## Requirements

### Requirement: Project cards provide localized project details

The projects page SHALL display each selected project's name, a concise
problem statement, verified implemented functionality, confirmed contributor
role when available, and localized interactive technology labels. Descriptions
SHALL distinguish implemented behavior from planned work and SHALL NOT claim
unverified features or results. Missing role or contribution details SHALL be
omitted without a pending marker.

#### Scenario: View project details in Spanish
- **WHEN** a visitor selects Spanish on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their Spanish names and descriptions, including their problem, verified features, confirmed contributor role when available, and technology labels that can be activated to inspect the related skill; unconfirmed details and pending markers are omitted

#### Scenario: View project details in English
- **WHEN** a visitor selects English on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their English names and descriptions, including their problem, verified features, confirmed contributor role when available, and technology labels that can be activated to inspect the related skill; unconfirmed details and pending markers are omitted

### Requirement: Project cards expose available demo and source links

The projects page SHALL render a localized action for each configured demo URL
and source repository URL, and SHALL omit the demo action when no demo URL is
configured.

#### Scenario: Open a project with a demo and repository
- **WHEN** a project has both a demo URL and a repository URL
- **THEN** its card offers separate actions to open the demo and the source repository

#### Scenario: Open a project without a demo
- **WHEN** a project has a repository URL but no demo URL
- **THEN** its card offers the source repository action and no demo action

### Requirement: Project cards display configured image previews

The projects page SHALL display configured project screenshots in its image
carousel and SHALL retain the existing generated cover for projects without
screenshots.

#### Scenario: Browse project screenshots
- **WHEN** a project has one or more screenshot paths configured
- **THEN** its card displays the screenshots in the project image carousel

#### Scenario: Display a project without screenshots
- **WHEN** a project has no screenshot paths configured
- **THEN** its card displays the generated project cover

### Requirement: Project carousels include configured videos

The projects page SHALL include configured video previews as navigable
carousel items alongside screenshot images.

#### Scenario: Browse configured video previews
- **WHEN** a project has video paths configured
- **THEN** each configured video is available as a carousel item

#### Scenario: Browse a project without videos
- **WHEN** a project has no video paths configured
- **THEN** its carousel contains only its configured screenshots

### Requirement: Video previews require user-initiated playback

Project videos SHALL remain paused until a visitor starts playback and SHALL
provide native playback controls and inline playback.

#### Scenario: Display a video preview
- **WHEN** a video carousel item becomes active
- **THEN** the video is paused and its native playback controls are available

#### Scenario: Start video playback
- **WHEN** a visitor activates the video's play control
- **THEN** playback begins within the project card without automatic playback

#### Scenario: Navigate away from a playing video
- **WHEN** a visitor changes the carousel item while a video is playing
- **THEN** the previous video stops playing

### Requirement: Featured projects describe confirmed contributions
The project showcase SHALL present localized summaries of the candidate's
confirmed contributions and current project status without implying
unconfirmed solo ownership or completion.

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

### Requirement: Project cards disclose demo availability
Each selected project card SHALL provide its source repository link and SHALL render a demo action only when a live demo URL is configured.

#### Scenario: OpenGarageFlow has no live demo
- **WHEN** a visitor views the OpenGarageFlow card
- **THEN** the source repository link remains available, and neither a demo action nor an unavailable-demo message is rendered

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

### Requirement: Project technology labels reveal skill evidence
Each project technology label SHALL open the shared skill detail behavior and associate the project with that skill's derived provenance, showing only supplied examples.

#### Scenario: Select a technology from a project card
- **WHEN** a visitor activates a technology label on a project card
- **THEN** the detail view shows the localized skill name, the project example when supplied, and a provenance entry linking back to that project without an empty example section or pending marker

#### Scenario: Open a project technology from elsewhere
- **WHEN** a visitor opens a skill that is related to a project from Home, About, Experience, Education, or Skills
- **THEN** the detail view lists that project with a link to its corresponding card

#### Scenario: View project technology evidence in either language
- **WHEN** a visitor switches between Spanish and English
- **THEN** project technology labels, supplied detail text, and project names use the active language, and unavailable details are omitted

### Requirement: OpenGarageFlow screenshots remain fully visible
The OpenGarageFlow project gallery SHALL show its configured screenshots without cropping and keep navigation controls outside the screenshot content area.

#### Scenario: View OpenGarageFlow gallery on desktop
- **WHEN** a visitor views or navigates the OpenGarageFlow gallery on desktop
- **THEN** each screenshot's full content is visible and previous/next controls do not cover it

#### Scenario: View OpenGarageFlow gallery at 390 pixels wide
- **WHEN** a visitor views or navigates the OpenGarageFlow gallery at a 390-pixel viewport width
- **THEN** each screenshot remains fully visible, controls remain operable, and neither control overlays screenshot content

### Requirement: Project technology labels show mapped icons
Each project technology label SHALL show its mapped brand icon when a matching icon exists and SHALL retain its localized text in all cases.

#### Scenario: Project technology has a mapped icon
- **WHEN** a visitor views a project technology with a mapped brand icon
- **THEN** the icon appears beside the localized technology name in the project card

#### Scenario: Project technology has no mapped icon
- **WHEN** a visitor views a project technology without a mapped brand icon
- **THEN** its localized name remains visible without a broken or misleading icon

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
