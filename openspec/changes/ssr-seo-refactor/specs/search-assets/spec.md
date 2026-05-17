## ADDED Requirements

### Requirement: robots.txt

The page SHALL serve a `robots.txt` file at `/robots.txt` that allows all crawlers full access and points to the sitemap URL.

#### Scenario: Crawler reads robots.txt

- **WHEN** a crawler requests `/robots.txt`
- **THEN** the response contains `User-agent: *\nAllow: /\nSitemap: https://kingdergarten.vercel.app/sitemap.xml`

### Requirement: sitemap.xml

The site SHALL serve a `sitemap.xml` file at `/sitemap.xml` listing the landing page URL with `<lastmod>`, `<changefreq>`, and `<priority>` values.

#### Scenario: Google Search Console reads sitemap

- **WHEN** `/sitemap.xml` is requested
- **THEN** the response is valid XML containing a `<url>` entry for `https://kingdergarten.vercel.app/` with `<changefreq>weekly</changefreq>` and `<priority>1.0</priority>`

### Requirement: No indexing of development URLs

Robots directives SHALL ensure only the production URL is indexed. Staging or development deployments SHALL include `<meta name="robots" content="noindex, nofollow">` if applicable, though this is typically handled by platform-level settings.

#### Scenario: Production site is indexable

- **WHEN** the production deployment at `kingdergarten.vercel.app` is accessed
- **THEN** no `<meta name="robots" content="noindex">` tag is present and robots.txt allows full crawling
