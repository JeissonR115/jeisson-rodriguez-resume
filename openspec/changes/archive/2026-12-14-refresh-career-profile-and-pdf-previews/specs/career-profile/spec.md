# Spec Delta

## Purpose

The career profile presents the candidate's confirmed education and selected
credentials, and lets visitors inspect or download the CV and supporting
certificates.

## ADDED Requirements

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
