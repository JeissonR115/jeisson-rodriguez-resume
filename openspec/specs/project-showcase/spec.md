# Project Showcase Specification

## Purpose

The project showcase presents selected work with localized descriptions,
relevant previews, and clear paths to try a live project or inspect its source.

## Requirements

### Requirement: Project cards provide localized project details

The projects page SHALL display each selected project's name, a concise
problem statement, verified implemented functionality, contributor role, and
technology labels in the active supported language. Descriptions SHALL
distinguish implemented behavior from planned work and SHALL NOT claim
unverified features or results.

#### Scenario: View project details in Spanish
- **WHEN** a visitor selects Spanish on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their Spanish names and descriptions, including their problem, verified features, contributor role or a pending marker, and technology labels

#### Scenario: View project details in English
- **WHEN** a visitor selects English on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their English names and descriptions, including their problem, verified features, contributor role or a pending marker, and technology labels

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
confirmed contributions without implying unconfirmed solo ownership.

#### Scenario: View featured contributions in Spanish
- **WHEN** a visitor views the featured projects in Spanish
- **THEN** OpenGarageFlow is described as a workshop-management platform developed with Next.js and NestJS, covering architecture through documented API, and Keepy Uppy as a two-player Godot game with physics, turn-based play, and an AI opponent

#### Scenario: View featured contributions in English
- **WHEN** a visitor views the featured projects in English
- **THEN** OpenGarageFlow is described as a workshop-management platform developed with Next.js and NestJS, covering architecture through documented API, and Keepy Uppy as a two-player Godot game with physics, turn-based play, and an AI opponent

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
