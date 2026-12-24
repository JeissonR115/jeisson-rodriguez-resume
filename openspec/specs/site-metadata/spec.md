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
Social-sharing image metadata SHALL reference an available public asset at exactly 1200 × 630 pixels through an absolute URL, and Twitter SHALL use the `summary_large_image` card type.

#### Scenario: Social preview image is supplied
- **WHEN** a social client reads the portfolio metadata
- **THEN** Open Graph and Twitter reference the same absolute public image URL, Open Graph declares 1200-pixel width and 630-pixel height, and the Twitter card type is `summary_large_image`

#### Scenario: Social preview image is pending
- **WHEN** the social preview asset is not available
- **THEN** image metadata does not publish a placeholder or broken URL and no pending marker is shown
