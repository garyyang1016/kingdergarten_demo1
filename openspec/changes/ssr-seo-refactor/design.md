## Context

Current frontend is a pure CSR React + Vite + Tailwind app deployed on Vercel. All rendering happens in the browser, meaning search crawlers see only an empty `<div id="root">` shell. The site has zero organic search visibility. The backend API (Go + Gin on Railway) is unaffected by rendering changes.

## Goals / Non-Goals

**Goals:**
- Convert the landing page from CSR to SSR so crawlers receive full HTML content
- Add complete SEO meta tags: `<title>`, `<meta description>`, Open Graph, Twitter Card, canonical URL
- Add Schema.org JSON-LD structured data for `EducationalOrganization` and `LocalBusiness`
- Add `sitemap.xml` and `robots.txt`
- Set `<html lang="zh-Hant-TW">`
- Keep all existing visual design and interactive features (booking form) working identically
- Zero changes to the backend API

**Non-Goals:**
- Multi-page routing (the landing page remains a single page)
- Image optimization or lazy loading improvements
- Performance metrics/bundling optimizations beyond what SSR naturally provides
- CMS integration
- i18n / multi-language support
- Changing the backend or database schema

## Decisions

### SSR Framework: Vike (vite-plugin-ssr) + vike-react

**Why Vike over alternatives:**
- **Vike** is the successor to `vite-plugin-ssr`, purpose-built for SSR on Vite
- Minimal migration path — existing React components remain mostly unchanged, just wrapped in Vike page conventions
- Native Vercel serverless support via `@vitejs/plugin-ssr` with zero additional server setup
- `vike-react` provides React-specific rendering utilities and `<head>` management
- Existing Tailwind CSS setup remains functional (Vite pipeline unchanged)

**Alternatives considered:**
- *Next.js migration*: Full framework rewrite; overkill for a single-page landing site
- *Manual SSR with Express + renderToString*: Requires custom server setup, harder Vercel integration
- *React Helmet Async + static pre-render*: Only improves meta tags, doesn't solve crawler content indexing

### File Structure

```
frontend/
├── pages/                      # Vike page convention
│   ├── _error/
│   │   └── +Page.tsx           # Error page
│   ├── index/
│   │   ├── +Page.tsx           # Main landing page (was App.tsx)
│   │   ├── +Head.tsx           # Page-specific head tags
│   │   └── +data.ts            # Page data (JSON-LD, etc.)
│   ├── _default/
│   │   ├── +Layout.tsx         # Site-wide layout (Header + Footer wrapper)
│   │   ├── +Head.tsx           # Default head tags
│   │   └── Layout.css          # Global styles (imports index.css)
│   └── robots.txt.page.ts      # Generate robots.txt
├── src/
│   ├── components/             # Unchanged: UI, layout, sections, booking
│   ├── hooks/                  # Unchanged: useBookingForm
│   ├── lib/                    # Unchanged: api.ts
│   └── data/
│       └── structured-data.ts  # JSON-LD generation utilities
├── public/
│   └── sitemap.xml             # Static sitemap
├── vite.config.ts              # Updated: add vike plugin
└── package.json               # Updated: add vike, vike-react
```

### Component Migration Strategy

All existing components in `src/components/` remain **unchanged** except for minor SSR safety fixes:
1. Components that use `useState`, `useEffect` — these work fine in Vike's SSR (they hydrate on the client)
2. Components accessing `window` or `document` — wrap in `useEffect` or Vike's `ClientOnly` wrapper
3. `Input.tsx` — HTML inputs render fine on server, no changes needed
4. `VisitBooking.tsx` — the booking form uses `useBookingForm` hook which initializes with SSR-safe defaults (`useState("")`, `useState(0)`), works correctly

### Head Management

Vike's `+Head.tsx` convention in each page directory replaces the static `index.html`. The head component accepts Vike's `<head>` wrapper:

```tsx
// pages/index/+Head.tsx
export default function Head() {
  return (
    <>
      <title>快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長</title>
      <meta name="description" content="..." />
      <meta property="og:title" content="..." />
      <link rel="canonical" href="https://kingdergarten.vercel.app" />
    </>
  );
}
```

### Structured Data (JSON-LD)

Static JSON-LD injected into `<head>`:
- `EducationalOrganization` — core school info
- `LocalBusiness` — address, phone, opening hours for GEO

Since the landing page content is static, JSON-LD is generated once at build time and embedded in `+Head.tsx`.

### Sitemap & Robots

- `public/sitemap.xml` — static file with the single page URL
- `frontend/pages/robots.txt.page.ts` — Vike page generating `text/plain` robots.txt allowing full indexing

### Vercel Deployment

Vike automatically generates Vercel serverless function configuration. No changes to the Vercel project settings needed — the deployment output is a standard SSR bundle.

## Risks / Trade-offs

- **[SSR hydration mismatch]** If a component renders differently on server vs client, React logs hydration warnings → Mitigation: Audit all components for `window`/`document` access, wrap in `ClientOnly` or `useEffect` guards
- **[Cold start latency]** Vercel serverless cold starts may add 200-500ms → Acceptable for SEO benefit; Vercel keeps functions warm under regular traffic
- **[Build size increase]** Vike adds ~15KB to the bundle → Negligible impact for a single-page site
- **[Booking form state]** The form must remain client-interactive, not pre-filled by server → Already works correctly since `useBookingForm` initializes with blank state in `useState`
