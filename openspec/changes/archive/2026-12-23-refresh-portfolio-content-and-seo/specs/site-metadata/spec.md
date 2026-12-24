# Spec Delta

## MODIFIED Requirements

### Requirement: Social preview images use a real public asset
Social-sharing image metadata SHALL reference an available public image at exactly 1200 × 630 pixels through an absolute URL, and Twitter SHALL use the `summary_large_image` card type.

#### Scenario: Social preview image is supplied
- **WHEN** a social client reads the portfolio metadata
- **THEN** Open Graph and Twitter reference the same absolute public image URL, Open Graph declares 1200-pixel width and 630-pixel height, and the Twitter card type is `summary_large_image`

#### Scenario: Social preview image is pending
- **WHEN** the social preview asset is not available
- **THEN** image metadata does not publish a placeholder or broken URL and no pending marker is shown
