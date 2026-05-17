# Kindergarten Landing Page — SSR + SEO Refactor (React Router v7)

## 概述

將現有 CSR（Client-Side Rendering）React 專案轉換為 SSR（Server-Side Rendering），使用 React Router v7 framework mode。目標是讓搜尋引擎爬蟲能看到完整 HTML 內容，同時加入完整的 SEO meta 標籤和結構化資料。

## 技術棧

| 層 | 現用 | 改後 |
|---|------|------|
| 框架 | Vite 8 + `@vitejs/plugin-react` | React Router v7 (framework mode, 內建 Vite + SSR) |
| CSS | Tailwind CSS 4 via `@tailwindcss/vite` | 不變 |
| SSR | 無（純 CSR） | RR7 內建 handler |
| 部署 | Vercel SPA | Vercel Serverless Functions (RR7 自動輸出) |
| 後端 | Go + Gin on Railway | 不變 |

## 設計決策

### 選擇 React Router v7 而非 Vike

React Router v7 framework mode 提供內建 SSR、file-based routing、自動 Vercel adapters，整合度比 Vike 更高。現有元件幾乎零改動即可遷移。

### 路由策略

單頁 landing page 用一個 index route：

```
routes.ts:
  index() → routes/_index.tsx
```

無需 lazy loading、無需 code-split — 單頁載入全部內容。

### SSR 資料流

```
Request → RR7 Server
  → loader() 回傳 SEO 靜態資料
  → renderToString() 產生完整 HTML（含 head meta + JSON-LD）
  → 瀏覽器/爬蟲收到完整內容
  → hydrate() 讓預約表單變互動
```

loader 不回傳 API 資料（表單是 client-side 互動），只回傳 SEO meta 和 JSON-LD。

## 專案結構

```
frontend/
├── app/
│   ├── routes.ts                 # 路由定義
│   ├── root.tsx                  # 根佈局（<html>, <head>, <body>）
│   ├── routes/
│   │   └── _index.tsx            # 首頁組件 + loader（取代 App.tsx）
│   ├── components/               # 搬移自 src/components/（不改）
│   │   ├── layout/               # Header, Hero, Footer
│   │   ├── sections/             # TeachingPhilosophy, CourseIntro, FutureDev, TeacherShowcase
│   │   ├── booking/              # VisitBooking
│   │   └── ui/                   # Button, Input, SectionTitle
│   ├── hooks/                    # useBookingForm（搬移，不改）
│   └── lib/                      # api.ts（搬移，不改）
├── public/
│   ├── sitemap.xml               # 靜態 sitemap
│   └── og-image.png              # Open Graph 分享圖
├── react-router.config.ts        # SSR mode: true
├── vite.config.ts                # 保留，只留 tailwindcss plugin
├── tailwind.config.ts            # 不變
└── package.json
```

## 元件遷移策略

| 元件 | 遷移方式 | 注意事項 |
|------|---------|---------|
| `src/App.tsx` | 搬至 `app/routes/_index.tsx`，七個 section 原封不動 | 移除 import，改用 RR7 元件組合 |
| `components/layout/*` | 直接搬入 `app/components/layout/` | 不改任何程式 |
| `components/sections/*` | 直接搬入 `app/components/sections/` | 不改任何程式 |
| `components/booking/*` | 直接搬入 `app/components/booking/` | `useBookingForm` 同址搬移 |
| `components/ui/*` | 直接搬入 `app/components/ui/` | 不改任何程式 |
| `hooks/useBookingForm.ts` | 搬入 `app/hooks/` | 不改程式 |
| `lib/api.ts` | 搬入 `app/lib/` | 不改程式 |
| `src/index.css` | 移至 `app/root.tsx` import | CSS 引入點改為 root |
| `tailwind.config.ts` | 保留在原位 | 不變 |
| `index.html` | **刪除** | 由 `app/root.tsx` 取代 |

## SEO Meta 標籤配置

### root.tsx 全域 head

```html
<html lang="zh-Hant-TW">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <Links />
    <Meta />
  </head>
```

### _index.tsx loader 回傳

```typescript
export async function loader(): Promise<SeoData> {
  return {
    title: "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
    description: "快樂陽光幼兒園位於台北市，提供 2-6 歲幼兒多元課程...",
    ogTitle: "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
    ogDescription: "位於台北市的快樂陽光幼兒園，提供語言發展、數學邏輯...",
    ogImage: "/og-image.png",
    canonical: "https://kingdergarten.vercel.app",
    twitterCard: "summary_large_image",
    jsonLd: { ... }
  };
}
```

### 透過 `<Meta />` 元件在 head 注入動態 meta

RR7 的 `<Meta>` 元件會自動從 loader data 產生對應的 `<meta>` 和 `<title>` 標籤。

## 結構化資料 (JSON-LD)

兩個 Schema.org type 嵌入 `<head>`：

### EducationalOrganization

```json
{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "快樂陽光幼兒園",
  "description": "...",
  "url": "https://kingdergarten.vercel.app",
  "telephone": "(02) 1234-5678",
  "email": "happysun@example.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "陽光路 88 號",
    "addressLocality": "台北市",
    "addressCountry": "TW"
  }
}
```

### LocalBusiness / ChildCare

```json
{
  "@context": "https://schema.org",
  "@type": "ChildCare",
  "name": "快樂陽光幼兒園",
  "address": { ... },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 25.0330,
    "longitude": 121.5654
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "08:00",
      "closes": "18:00"
    }
  ]
}
```

## 搜尋引擎 assets

### sitemap.xml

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

### robots.txt

透過 RR7 resource route 產生：

```
User-agent: *
Allow: /
Sitemap: https://kingdergarten.vercel.app/sitemap.xml
```

## 依附套件

### 移除

- `@vitejs/plugin-react` — RR7 內建 React 支援

### 新增

- `@react-router/dev` — RR7 CLI 與 build
- `@react-router/node` — Node.js adapter（Vercel serverless 相容）
- `@react-router/serve` — 本地 dev 用（可選）

### 保留

- `@tailwindcss/vite` — Tailwind plugin（vite.config.ts 保留）
- `tailwindcss` — CSS 框架
- 所有 react / react-dom

## 風險與緩解

| 風險 | 緩解 |
|------|------|
| `useBookingForm` 在 SSR 時呼叫 `fetch` | loader 不回傳需要 fetch 的資料；useBookingForm 只在 client 端觸發（onSubmit） |
| RR7 與 Tailwind v4 相容性 | `@tailwindcss/vite` 是純 Vite plugin，RR7 底層仍是 Vite，相容 |
| Cold start latency（Vercel serverless） | 單頁 SSR 渲染極快（< 50ms），cold start 在 Vercel 上有緩解機制 |
| Hydration mismatch | 所有元件有 SSR-safe 初始值，不需特殊處理 |

## 測試

| 測試層級 | 工具 | 測試內容 |
|---------|------|---------|
| 建置 | `react-router build` | 確認 SSR bundle 正常輸出 |
| 內容 | `curl` | 確認回傳的 HTML 包含所有 section 文字 |
| JSON-LD 語法 | Google Rich Results Test | 確認結構化資料有效 |
| 互動 | Playwright | 確認預約表單在 hydration 後可操作 |
