## 1. Vike Installation and Configuration

- [ ] 1.1 Install `vike` and `vike-react` packages and their peer dependencies
- [ ] 1.2 Add Vike plugin to `vite.config.ts` and configure SSR settings
- [ ] 1.3 Add Vike TypeScript integration (`+types.ts` or `renderer/+config.ts`) for path aliases

## 2. Page Structure Migration

- [ ] 2.1 Create `pages/` directory with Vike page convention structure (`_default/`, `index/`)
- [ ] 2.2 Move `App.tsx` content into `pages/index/+Page.tsx` as the main landing page component
- [ ] 2.3 Create `pages/_default/+Layout.tsx` wrapping Header and Footer around page content
- [ ] 2.4 Create `pages/_default/+Head.tsx` for global head elements (lang, viewport, charset)
- [ ] 2.5 Move global CSS import (`index.css`) into the layout or `+config.ts` entry

## 3. SSR Compatibility

- [ ] 3.1 Audit all components for `window`/`document` access and wrap browser-only code in `useEffect` guards
- [ ] 3.2 Ensure `useBookingForm` hook uses only SSR-safe initial values (empty strings, 0) — already compliant, verify
- [ ] 3.3 Verify Tailwind CSS classes render correctly in SSR (no CSS-in-JS runtime issues)

## 4. SEO Metadata

- [ ] 4.1 Create `pages/index/+Head.tsx` with `<title>`, `<meta name="description">`, and `<link rel="canonical">`
- [ ] 4.2 Add Open Graph meta tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`)
- [ ] 4.3 Add Twitter Card meta tags (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`)
- [ ] 4.4 Set `<html lang="zh-Hant-TW">` and `<meta name="viewport">` in default head
- [ ] 4.5 Add favicon reference in head (placeholder or generate a simple one)

## 5. Structured Data (JSON-LD)

- [ ] 5.1 Create `frontend/src/data/structured-data.ts` with `EducationalOrganization` JSON-LD generator
- [ ] 5.2 Add `LocalBusiness` (ChildCare) JSON-LD schema with address, phone, hours, and geo coordinates
- [ ] 5.3 Embed JSON-LD `<script>` tags in `pages/index/+Head.tsx`
- [ ] 5.4 Validate JSON-LD output with Google Rich Results Test (manual check after deploy)

## 6. Search Engine Assets

- [ ] 6.1 Create `public/sitemap.xml` with the single landing page URL, `<lastmod>`, `<changefreq>weekly`, `<priority>1.0`
- [ ] 6.2 Create `pages/robots.txt.page.ts` serving `User-agent: *\nAllow: /\nSitemap: <canonical-url>/sitemap.xml`
- [ ] 6.3 Verify both files are served at correct paths after build

## 7. Vercel Deployment

- [ ] 7.1 Update `vercel.json` (if present) or Vite config to set SSR as the deployment target instead of SPA
- [ ] 7.2 Run `npx vite build` and verify the output includes serverless function files for Vercel
- [ ] 7.3 Deploy to Vercel and verify the page renders full HTML content with `curl`
- [ ] 7.4 Verify production site shows full HTML content in View Source (all section text visible)
- [ ] 7.5 Verify the booking form still functions correctly on the deployed SSR version
