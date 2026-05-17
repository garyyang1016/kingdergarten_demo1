# SSR + SEO Refactor Implementation Plan (React Router v7)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the kindergarten landing page from pure CSR (Vite SPA) to SSR with full SEO metadata, JSON-LD structured data, and search engine assets using React Router v7 framework mode.

**Architecture:** Replace `@vitejs/plugin-react` + `index.html` entry with React Router v7 framework mode. All existing React components move from `src/components/` to `app/components/` unchanged. RR7 provides file-based routing, SSR rendering, and automatic Vercel serverless output.

**Tech Stack:** React Router v7 framework mode, Tailwind CSS 4 via `@tailwindcss/vite`, Go backend unchanged.

---

## File Structure

```
frontend/
├── app/                            # NEW: RR7 framework directory
│   ├── routes.ts                   # Route definitions
│   ├── root.tsx                    # Root layout (HTML shell)
│   ├── routes/
│   │   └── _index.tsx              # Landing page (replaces App.tsx)
│   ├── components/                 # Copied from src/components/ unchanged
│   │   ├── layout/                 # Header.tsx, Hero.tsx, Footer.tsx
│   │   ├── sections/               # TeachingPhilosophy, CourseIntro, FutureDev, TeacherShowcase
│   │   ├── booking/                # VisitBooking.tsx
│   │   └── ui/                     # SectionTitle.tsx, Button.tsx, Input.tsx
│   ├── hooks/                      # useBookingForm.ts (copied unchanged)
│   └── lib/                        # api.ts (copied unchanged)
├── public/
│   └── sitemap.xml                 # NEW: static sitemap
├── react-router.config.ts          # NEW: RR7 config
├── vite.config.ts                  # MODIFY: remove @vitejs/plugin-react
├── tailwind.config.ts              # UNCHANGED
├── index.html                      # DELETE (replaced by root.tsx)
└── src/                            # DELETE (all content moved to app/)
```

---

## Task 1: Install RR7 and Update Config

**Files:**
- Modify: `frontend/package.json`
- Modify: `frontend/vite.config.ts`
- Create: `frontend/react-router.config.ts`
- Delete: `frontend/index.html`

- [ ] **Step 1: Install React Router v7 packages**

```bash
cd C:\Code\kingdergarten\frontend
npm install react-router @react-router/node @react-router/serve
npm install -D @react-router/dev
npm uninstall @vitejs/plugin-react
```

Expected: 4 packages added, `@vitejs/plugin-react` removed from package.json.

- [ ] **Step 2: Create react-router.config.ts**

Write `frontend/react-router.config.ts`:
```ts
import type { Config } from "@react-router/dev/config";
export default { ssr: true } satisfies Config;
```

- [ ] **Step 3: Update vite.config.ts**

Replace content of `frontend/vite.config.ts`:
```ts
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter(), tailwindcss()],
});
```

- [ ] **Step 4: Update package.json scripts**

Edit `frontend/package.json` — replace the `"scripts"` block:
```json
"scripts": {
  "dev": "react-router dev",
  "build": "react-router build",
  "start": "react-router-serve ./build/server/index.js"
}
```

- [ ] **Step 5: Delete index.html**

```bash
Remove-Item C:\Code\kingdergarten\frontend\index.html
```

- [ ] **Step 6: Verify install**

```bash
cd C:\Code\kingdergarten\frontend && npx react-router --version
```

Expected: Shows RR7 version number.

- [ ] **Step 7: Commit**

```bash
cd C:\Code\kingdergarten
git add frontend/package.json frontend/package-lock.json frontend/vite.config.ts frontend/react-router.config.ts frontend/index.html
git commit -m "feat: install React Router v7, update config, remove index.html"
```

---

## Task 2: Create root.tsx (HTML Shell + Layout)

**Files:**
- Create: `frontend/app/root.tsx`

- [ ] **Step 1: Create app directory**

```bash
mkdir -p "C:\Code\kingdergarten\frontend\app"
```

- [ ] **Step 2: Write root.tsx**

Write `frontend/app/root.tsx`:
```tsx
import { Links, Meta, Outlet, Scripts } from "react-router";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <Links />
        <Meta />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
```

- [ ] **Step 3: Commit**

```bash
cd C:\Code\kingdergarten
git add frontend/app/root.tsx
git commit -m "feat: add root.tsx with HTML shell and meta links"
```

---

## Task 3: Create Routes Config

**Files:**
- Create: `frontend/app/routes.ts`

- [ ] **Step 1: Write routes.ts**

Write `frontend/app/routes.ts`:
```ts
import { type RouteConfig, index } from "@react-router/dev/routes";

export default [index("routes/_index.tsx")] satisfies RouteConfig;
```

- [ ] **Step 2: Commit**

```bash
git add frontend/app/routes.ts
git commit -m "feat: add routes.ts with index route"
```

---

## Task 4: Migrate Components (Copy from src/ to app/)

**Files:**
- Create: `frontend/app/components/layout/Header.tsx`, `Hero.tsx`, `Footer.tsx`
- Create: `frontend/app/components/sections/TeachingPhilosophy.tsx`, `CourseIntroduction.tsx`, `FutureDevelopment.tsx`, `TeacherShowcase.tsx`
- Create: `frontend/app/components/booking/VisitBooking.tsx`
- Create: `frontend/app/components/ui/SectionTitle.tsx`, `Button.tsx`, `Input.tsx`
- Create: `frontend/app/hooks/useBookingForm.ts`
- Create: `frontend/app/lib/api.ts`

- [ ] **Step 1: Copy all source files from src/ to app/**

The component code itself is UNCHANGED — only the import paths are adjusted (see next step).

```bash
mkdir -p "C:\Code\kingdergarten\frontend\app\components\layout"
mkdir -p "C:\Code\kingdergarten\frontend\app\components\sections"
mkdir -p "C:\Code\kingdergarten\frontend\app\components\booking"
mkdir -p "C:\Code\kingdergarten\frontend\app\components\ui"
mkdir -p "C:\Code\kingdergarten\frontend\app\hooks"
mkdir -p "C:\Code\kingdergarten\frontend\app\lib"
Copy-Item "C:\Code\kingdergarten\frontend\src\components\layout\*" "C:\Code\kingdergarten\frontend\app\components\layout\"
Copy-Item "C:\Code\kingdergarten\frontend\src\components\sections\*" "C:\Code\kingdergarten\frontend\app\components\sections\"
Copy-Item "C:\Code\kingdergarten\frontend\src\components\booking\*" "C:\Code\kingdergarten\frontend\app\components\booking\"
Copy-Item "C:\Code\kingdergarten\frontend\src\components\ui\*" "C:\Code\kingdergarten\frontend\app\components\ui\"
Copy-Item "C:\Code\kingdergarten\frontend\src\hooks\*" "C:\Code\kingdergarten\frontend\app\hooks\"
Copy-Item "C:\Code\kingdergarten\frontend\src\lib\*" "C:\Code\kingdergarten\frontend\app\lib\"
```

- [ ] **Step 2: Fix import paths in copied files**

The components in `app/components/sections/` import from `"../ui/SectionTitle"`. These relative imports still work because the file layout is identical within `app/components/`.

**No import path changes are needed.** Verify:
- `app/components/sections/TeachingPhilosophy.tsx` imports from `"../ui/SectionTitle"` → resolves to `app/components/ui/SectionTitle.tsx` ✅
- `app/components/booking/VisitBooking.tsx` imports from `"../ui/SectionTitle"`, `"../ui/Input"`, `"../ui/Button"`, `"../../hooks/useBookingForm"` → all resolve correctly ✅
- `app/components/layout/Header.tsx` has no local imports beyond React ✅

- [ ] **Step 3: Commit**

```bash
cd C:\Code\kingdergarten
git add frontend/app/components/ frontend/app/hooks/ frontend/app/lib/
git commit -m "feat: copy components, hooks, and lib to app/ directory"
```

---

## Task 5: Create _index.tsx (Landing Page with SSR Loader)

**Files:**
- Create: `frontend/app/routes/_index.tsx`
- Create: `frontend/app/app.css` (moved from src/index.css)

- [ ] **Step 1: Move CSS import to app/**

Copy the CSS file to app/ so it can be imported by root.tsx.

Write `frontend/app/app.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;800&display=swap');
@import "tailwindcss";
@config "../tailwind.config.ts";

html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 2: Update root.tsx to import CSS**

Add CSS import line to `frontend/app/root.tsx` at the top of the file (after the react-router import, before the Layout function):

```tsx
import "./app.css";
```

The full root.tsx file after the edit:
```tsx
import { Links, Meta, Outlet, Scripts } from "react-router";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <Links />
        <Meta />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
```

- [ ] **Step 3: Write _index.tsx with loader**

Write `frontend/app/routes/_index.tsx`:
```tsx
import type { Route } from "./+types/_index";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import TeachingPhilosophy from "../components/sections/TeachingPhilosophy";
import CourseIntroduction from "../components/sections/CourseIntroduction";
import FutureDevelopment from "../components/sections/FutureDevelopment";
import TeacherShowcase from "../components/sections/TeacherShowcase";
import VisitBooking from "../components/booking/VisitBooking";
import Footer from "../components/layout/Footer";

export function loader() {
  const canonical = "https://kingdergarten.vercel.app";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: "快樂陽光幼兒園",
        description: "快樂陽光幼兒園位於台北市，提供 2-6 歲幼兒多元課程，包含語言發展、數學邏輯、藝術創作、體能活動與音樂律動，以愛與關懷陪伴孩子快樂成長。",
        url: canonical,
        telephone: "(02) 1234-5678",
        email: "happysun@example.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "陽光路 88 號",
          addressLocality: "台北市",
          addressCountry: "TW",
        },
      },
      {
        "@type": "ChildCare",
        name: "快樂陽光幼兒園",
        address: {
          "@type": "PostalAddress",
          streetAddress: "陽光路 88 號",
          addressLocality: "台北市",
          addressCountry: "TW",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 25.033,
          longitude: 121.5654,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
        ],
      },
    ],
  };

  return {
    title: "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
    description:
      "快樂陽光幼兒園位於台北市，提供 2-6 歲幼兒多元課程 — 語言發展、數學邏輯、藝術創作、體能活動、音樂律動。預約參觀體驗陽光般的教育環境。",
    "og:title": "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
    "og:description":
      "台北市優質幼兒園，語言發展、數學邏輯、藝術創作、體能活動、音樂律動多元課程。",
    "og:image": `${canonical}/og-image.png`,
    "og:url": canonical,
    "og:type": "website",
    "twitter:card": "summary_large_image",
    "twitter:title": "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
    "twitter:description":
      "台北市優質幼兒園，語言發展、數學邏輯、藝術創作、體能活動、音樂律動多元課程。",
    "twitter:image": `${canonical}/og-image.png`,
    canonical,
    jsonLd,
  };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [];

  const metaTags = [
    { title: data.title },
    { name: "description", content: data.description },
    { property: "og:title", content: data["og:title"] },
    { property: "og:description", content: data["og:description"] },
    { property: "og:image", content: data["og:image"] },
    { property: "og:url", content: data["og:url"] },
    { property: "og:type", content: data["og:type"] },
    { name: "twitter:card", content: data["twitter:card"] },
    { name: "twitter:title", content: data["twitter:title"] },
    { name: "twitter:description", content: data["twitter:description"] },
    { name: "twitter:image", content: data["twitter:image"] },
    { tagName: "link", rel: "canonical", href: data.canonical },
    {
      "script:ld+json": data.jsonLd,
    },
  ];

  return metaTags;
}

export default function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TeachingPhilosophy />
        <CourseIntroduction />
        <FutureDevelopment />
        <TeacherShowcase />
        <VisitBooking />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 4: Commit**

```bash
cd C:\Code\kingdergarten
git add frontend/app/routes/ frontend/app/app.css frontend/app/root.tsx
git commit -m "feat: add landing page route with SSR loader, SEO meta, and JSON-LD"
```

---

## Task 6: Remove Old src/ Directory

**Files:**
- Delete: `frontend/src/` (all files)

- [ ] **Step 1: Remove old source directory**

```bash
Remove-Item -Recurse -Force "C:\Code\kingdergarten\frontend\src"
```

- [ ] **Step 2: Commit**

```bash
cd C:\Code\kingdergarten
git add frontend/src/
git commit -m "chore: remove old src/ directory (migrated to app/)"
```

---

## Task 7: Add Search Engine Assets

**Files:**
- Create: `frontend/public/sitemap.xml`
- Create: `frontend/app/routes/robots[.]txt.ts`

- [ ] **Step 1: Write sitemap.xml**

```bash
mkdir -p "C:\Code\kingdergarten\frontend\public"
```

Write `frontend/public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://kingdergarten.vercel.app/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

- [ ] **Step 2: Write robots.txt route**

Write `frontend/app/routes/robots[.]txt.ts`:
```ts
export async function loader() {
  const canonical = "https://kingdergarten.vercel.app";
  const content = `User-agent: *\nAllow: /\nSitemap: ${canonical}/sitemap.xml\n`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
```

- [ ] **Step 3: Create placeholder OG image**

Create a simple SVG placeholder for the OG image:

```bash
# Placeholder — a real image should be provided later
```

Write `frontend/public/og-image.png` — use a placeholder or create a simple colored rectangle with text. For now, create an SVG fallback that Vercel can serve:

Write `frontend/public/og-image.svg`:
```svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#4A90D9"/>
  <circle cx="200" cy="315" r="120" fill="#F5C842" opacity="0.5"/>
  <text x="600" y="280" font-family="sans-serif" font-size="64" font-weight="bold" fill="white" text-anchor="middle">快樂陽光幼兒園</text>
  <text x="600" y="380" font-family="sans-serif" font-size="36" fill="white" text-anchor="middle" opacity="0.9">讓每個孩子在陽光下快樂成長</text>
</svg>
```

- [ ] **Step 4: Commit**

```bash
cd C:\Code\kingdergarten
git add frontend/public/ frontend/app/routes/robots.txt.ts
git commit -m "feat: add sitemap.xml, robots.txt route, and OG image placeholder"
```

---

## Task 8: Build and Verify SSR Output

- [ ] **Step 1: Build the project**

```bash
cd C:\Code\kingdergarten\frontend && npx react-router build
```

Expected: Build succeeds with no errors. Output in `frontend/build/`.

- [ ] **Step 2: Start local SSR server and verify HTML content**

```bash
cd C:\Code\kingdergarten\frontend && npx react-router-serve ./build/server/index.js &
Start-Sleep -Seconds 3
curl http://localhost:3000 2>&1 | Select-String "教學理念|課程介紹|未來發展|師資介紹|預約參觀|zh-Hant-TW|og:title|ld+json"
```

Expected: The curl output shows all section headings, `<html lang="zh-Hant-TW">`, `og:title`, and JSON-LD `<script>` tag in the HTML.

If the build fails, read the error and fix before proceeding.

- [ ] **Step 3: Verify robots.txt and sitemap**

```bash
curl http://localhost:3000/robots.txt
curl http://localhost:3000/sitemap.xml
```

Expected:
- robots.txt: `User-agent: *\nAllow: /\nSitemap: https://kingdergarten.vercel.app/sitemap.xml`
- sitemap.xml: valid XML with the page URL

- [ ] **Step 4: Commit**

```bash
cd C:\Code\kingdergarten
git add frontend/build/
git commit -m "build: SSR bundle output"
```

---

## Task 9: Deploy and Verify on Vercel

- [ ] **Step 1: Clean up and push to GitHub**

```bash
cd C:\Code\kingdergarten
git push
```

- [ ] **Step 2: Redeploy on Vercel**

Go to Vercel Dashboard → your project → Deployments → Redeploy (it pulls from GitHub).

- [ ] **Step 3: Verify production SSR**

```bash
curl https://kingdergarten.vercel.app 2>&1 | Select-String "教學理念|課程介紹|zh-Hant-TW"
```

Expected: The full page HTML is returned (not an empty `<div id="root">`).

- [ ] **Step 4: Verify booking form still works**

Use Playwright or manual browser test: fill the form and submit — should call the Railway API correctly.

- [ ] **Step 5: Verify JSON-LD with Google Rich Results Test**

Submit `https://kingdergarten.vercel.app` to https://search.google.com/test/rich-results
