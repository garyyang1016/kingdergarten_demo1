## Why

The kindergarten landing page currently uses client-side rendering (CSR), which prevents search engines from properly indexing page content. Google and other crawlers see an empty HTML shell with no meaningful text, resulting in zero organic search visibility. With the site already deployed on Vercel, SSR is the natural solution to expose full HTML content to crawlers while retaining React's interactive features.

## What Changes

- **BREAKING**: Convert from pure Vite + React CSR to SSR using Vike (vite-plugin-ssr) for server-side rendering on Vercel
- Add per-page `<head>` meta tags via `<title>`, `<meta name="description">`, Open Graph, and Twitter Card tags
- Add Schema.org JSON-LD structured data (`EducationalOrganization`, `LocalBusiness`) to the landing page root
- Add `sitemap.xml` and `robots.txt` generation
- Add `<html lang="zh-Hant-TW">` attribute
- Implement `<link rel="canonical">` for the page
- Add `<meta name="viewport">` with proper content
- Replace static `index.html` with Vike's `+Head.tsx` component for dynamic head management

## Capabilities

### New Capabilities

- `ssr-rendering`: Server-side rendering pipeline via Vike on Vercel, producing full HTML for crawlers
- `seo-metadata`: Dynamic per-section meta tags (title, description, OG, Twitter), canonical URL, lang attribute
- `structured-data`: JSON-LD Schema.org markup for `EducationalOrganization` and `LocalBusiness`
- `search-assets`: sitemap.xml, robots.txt, and page indexing directives for search engines

### Modified Capabilities

<!-- No existing specs to modify — this is a greenfield SEO layer on top of existing components -->

## Impact

- Frontend: All React components need to be compatible with Vike's SSR rendering (no `window`/`document` access during SSR)
- Frontend: `index.html` replaced by Vike's layout/head system; `App.tsx` becomes Vike page wrapper
- Frontend: New dependencies: `vike`, `vike-react`
- Frontend: Tailwind CSS setup remains compatible (already works with Vite)
- Backend: No changes — booking API is independent of rendering mode
- Vercel: Deployment target may need updating from SPA preset to SSR
