# Spec Delta

## Purpose

The project showcase presents selected work with localized descriptions,
relevant previews, and clear paths to try a live project or inspect its source.

## ADDED Requirements

### Requirement: Project cards provide localized project details

The projects page SHALL display each configured project's name and description
in the active supported language, and SHALL include the project's configured
technology labels.

#### Scenario: View project details in Spanish
- **WHEN** a visitor selects Spanish on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their Spanish names and descriptions

#### Scenario: View project details in English
- **WHEN** a visitor selects English on the projects page
- **THEN** Keepy Uppy and OpenGarageFlow show their English names and descriptions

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
