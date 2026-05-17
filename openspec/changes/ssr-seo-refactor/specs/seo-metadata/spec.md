## ADDED Requirements

### Requirement: Page-level title and description

The landing page SHALL include a `<title>` tag and `<meta name="description">` tag in the HTML head. The title MUST be "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長". The description MUST summarize the kindergarten in 150-160 characters.

#### Scenario: Search engine snippet displays correct title and description

- **WHEN** a search engine crawler requests the page
- **THEN** the HTML head contains `<title>快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長</title>` and `<meta name="description" content="<summary>">`

### Requirement: Open Graph meta tags

The page SHALL include Open Graph meta tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) so social media shares display a rich preview card.

#### Scenario: Facebook/Twitter share renders preview card

- **WHEN** the page URL is shared on Facebook or Twitter
- **THEN** the link preview shows the kindergarten name, description, and a representative image

### Requirement: Twitter Card meta tags

The page SHALL include Twitter Card meta tags (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) with `summary_large_image` card type.

#### Scenario: Twitter share renders large image card

- **WHEN** the page URL is shared on Twitter
- **THEN** the tweet embed shows a large image card with the kindergarten name and description

### Requirement: Canonical URL

The page SHALL include a `<link rel="canonical">` tag pointing to the primary URL `https://kingdergarten.vercel.app`.

#### Scenario: Canonical URL prevents duplicate content penalty

- **WHEN** the page is accessed via any URL variant
- **THEN** the HTML head contains `<link rel="canonical" href="https://kingdergarten.vercel.app">`

### Requirement: HTML lang attribute

The `<html>` element SHALL include `lang="zh-Hant-TW"` to indicate Traditional Chinese (Taiwan) content for accessibility and search engines.

#### Scenario: Screen reader identifies language correctly

- **WHEN** a screen reader accesses the page
- **THEN** the `<html>` tag contains `lang="zh-Hant-TW"`

### Requirement: Viewport meta tag

The page SHALL include `<meta name="viewport" content="width=device-width, initial-scale=1.0">` for proper mobile rendering.

#### Scenario: Mobile browser renders at correct scale

- **WHEN** the page is accessed on a mobile device
- **THEN** the viewport meta tag ensures content scales correctly to the device width
