# Site Metadata Specification

## Purpose

Helps visitors and search or social-sharing clients identify the portfolio and
interpret its content in the language currently presented by the site.

## Requirements

### Requirement: Search and sharing metadata reflects the portfolio and active language
The document SHALL provide a descriptive portfolio title, summary, canonical public URL, Open Graph metadata, and Twitter card metadata in the active supported language.

#### Scenario: Load the default Spanish experience
- **WHEN** a visitor loads the site with its default language
- **THEN** the document language is `es` and its title and description are Spanish and describe Jeisson's portfolio

#### Scenario: Switch the site language
- **WHEN** a visitor switches from Spanish to English or English to Spanish
- **THEN** the document language, title, description, and social-sharing text update to match the selected language

### Requirement: Social preview images use a real public asset
Social-sharing image metadata SHALL reference an available public image and SHALL NOT expose a pending marker or broken asset URL.

#### Scenario: Social preview image is supplied
- **WHEN** a public social preview image is available
- **THEN** Open Graph and Twitter metadata reference its absolute public URL

#### Scenario: Social preview image is pending
- **WHEN** no social preview image has been supplied
- **THEN** the site records the asset as pending without publishing a placeholder URL
