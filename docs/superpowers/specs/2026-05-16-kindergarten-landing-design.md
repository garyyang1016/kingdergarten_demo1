# 快樂陽光幼兒園 Landing Page — 設計文件

## 概述

為「快樂陽光幼兒園」建立一個溫馨歡樂的單頁 landing page。藍色主調、黃色點綴，包含教學理念、課程介紹、未來發展、師資介紹、預約參觀五大區塊。預約表單串接真實後端 API，資料寫入 PostgreSQL。

## 技術棧

| 層級 | 技術 | 部署 |
|------|------|------|
| 前端 | React 18 + TypeScript + Vite + Tailwind CSS | Vercel |
| 後端 | Go + Gin | Railway |
| 資料庫 | PostgreSQL (Neon) | Neon |
| DB 版控 | golang-migrate | - |

## 專案結構

```
kingdergarten/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/          # Header, Hero, Footer
│   │   │   ├── sections/        # TeachingPhilosophy, CourseIntro, FutureDev, TeacherShowcase
│   │   │   ├── booking/         # VisitBooking 表單
│   │   │   └── ui/              # Button, Input, SectionTitle
│   │   ├── hooks/               # useSmoothScroll, useBookingForm
│   │   ├── lib/                 # API client (fetch wrapper)
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── tailwind.config.ts
│   └── package.json
│
├── backend/
│   ├── cmd/server/main.go
│   ├── internal/
│   │   ├── handler/booking.go
│   │   ├── model/booking.go
│   │   ├── repository/booking.go
│   │   ├── service/booking.go
│   │   └── middleware/cors.go
│   ├── migrations/
│   │   ├── 000001_create_bookings.up.sql
│   │   └── 000001_create_bookings.down.sql
│   ├── go.mod
│   └── go.sum
│
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-05-16-kindergarten-landing-design.md
```

## 頁面結構

單頁滾動式，由上到下 8 個區塊：

1. **Header** — 固定頂部導航，園所名稱 + 五個錨點連結（桌機），漢堡選單（手機）
2. **Hero** — 藍色漸層背景，園名 + 標語 + 黃色 CTA 按鈕 → 平滑滾動至預約區塊
3. **教學理念** — 四個核心價值卡片（愛與關懷、探索學習、多元發展、品格教育）
4. **課程介紹** — 五大課程領域（語言發展、數學邏輯、藝術創作、體能活動、音樂律動）
5. **未來發展** — 里程碑時間軸，桌機左右交錯、手機垂直排列
6. **師資介紹** — 教師卡片網格，大頭照 + 姓名 + 職稱 + 專長標籤
7. **預約參觀** — 表單區塊，桌機左右雙欄、手機單欄堆疊
8. **Footer** — 版權、電話、地址、社群連結預留

## 主題系統

### 色彩

在 `tailwind.config.ts` 中擴展自訂色階：

| Token | Hex | 用途 |
|-------|-----|------|
| `blue-50` | `#EDF5FC` | 極淡藍底 |
| `blue-100` | `#D6E9F8` | 卡片 / 區塊底色 |
| `blue-400` | `#6AB0F3` | Hero 漸層亮端 |
| `blue-600` | `#4A90D9` | 主色：Header、Hero、按鈕、連結 |
| `blue-800` | `#2B5A8C` | Hover 深色 |
| `blue-900` | `#1E3A5F` | Footer 背景 |
| `yellow-50` | `#FFFDF5` | 預約表單區塊底色 |
| `yellow-100` | `#FFF3CD` | Tag / 高亮背景 |
| `yellow-300` | `#F9E076` | 淡黃背景 |
| `yellow-500` | `#F5C842` | 點綴色：CTA 按鈕、重點裝飾 |
| `yellow-700` | `#D4A017` | Hover 深黃 |

### 字體

- **Noto Sans TC**（Google Fonts），支援繁體中文
- `font-display: swap` 避免 FOIT

### 圓角

- 卡片、按鈕使用 `rounded-xl`（16px），營造柔和友善感

### 響應式斷點

使用 Tailwind 預設斷點：
- `sm`（640px+）：小尺寸平板
- `md`（768px+）：平板，導航列改為展開、部分區塊雙欄
- `lg`（1024px+）：桌機，內容置中 max-w-6xl

## 後端 API

### 端點

| 方法 | 路徑 | 說明 | 驗證 |
|------|------|------|------|
| `POST` | `/api/v1/bookings` | 建立預約 | name, phone, email, visit_date, child_age 必填 |
| `GET` | `/api/health` | 健康檢查 | - |

### 資料表 `bookings`

| 欄位 | 型別 | 限制 |
|------|------|------|
| `id` | `SERIAL PRIMARY KEY` | - |
| `name` | `VARCHAR(50)` | NOT NULL |
| `phone` | `VARCHAR(20)` | NOT NULL |
| `email` | `VARCHAR(100)` | NOT NULL |
| `visit_date` | `DATE` | NOT NULL |
| `child_age` | `SMALLINT` | NOT NULL, CHECK (2-6) |
| `message` | `TEXT` | nullable |
| `created_at` | `TIMESTAMPTZ` | NOT NULL DEFAULT NOW() |

### 請求/回應範例

```json
// POST /api/v1/bookings
{
  "name": "王大明",
  "phone": "0912345678",
  "email": "wang@example.com",
  "visit_date": "2026-06-15",
  "child_age": 4,
  "message": "希望上午參觀"
}

// 201 Created
{
  "id": 1,
  "message": "預約成功，我們將盡快與您聯繫"
}

// 422 Unprocessable Entity
{
  "error": "validation failed",
  "details": {
    "name": "此欄位為必填",
    "email": "請輸入有效的電子郵件地址"
  }
}
```

### 後端結構

- **handler**: Gin HTTP handler，參數綁定與回應格式化
- **service**: 商業邏輯與資料驗證
- **repository**: 資料庫操作（`database/sql` + `lib/pq`）
- **middleware**: CORS（允許 Vercel 網域）

## 前端組件

### 共用 UI 組件

- **SectionTitle**: 區塊標題，藍色底線裝飾 + 黃色圓點
- **Button**: 兩種 variant：`primary`（藍底白字）、`accent`（黃底深字），含 loading spinner

### 內容區塊

- **TeachingPhilosophy**: 四個 value card，`bg-blue-100` 背景，圖示 + 標題 + 說明
- **CourseIntroduction**: 五個課程 card，`bg-yellow-100` tag 標記領域
- **FutureDevelopment**: 里程碑時間軸，`md:` 下左右交錯，垂直中線 + 黃色 `bg-yellow-500` 圓點
- **TeacherShowcase**: 4+ 教師卡片，`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4`，hover 上浮陰影

### 預約表單

- **VisitBooking**: 雙欄佈局（`lg:flex-row`），左側簡介 + 右側表單
- 欄位：name, phone, email, visit_date, child_age（select 2-6）, message（textarea）
- 前端驗證（必填、email 格式、電話長度、日期不為過去）
- 送出 → 呼叫 POST /api/v1/bookings → loading spinner → 成功顯示感謝文案 或 顯示錯誤訊息
- 使用 `fetch` 呼叫 Railway 後端 `/api/v1/bookings`

## 錯誤處理

| 場景 | 前端行為 |
|------|----------|
| 網路錯誤 / 後端不可達 | Toast 提示「連線異常，請稍後再試」 |
| 422 驗證失敗 | 對應欄位顯示後端回傳的錯誤訊息 |
| 500 伺服器錯誤 | Toast 提示「系統忙碌中，請稍後再試」 |
| 表單欄位空白 | 前端即時校驗，紅色邊框 + 錯誤文字 |

## 待辦 / 未來擴充

- 後台管理系統（查看預約列表）
- Email 通知（預約確認信）
- 管理員登入認證
