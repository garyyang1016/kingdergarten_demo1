# 🏫 快樂陽光幼兒園 Landing Page

快樂陽光幼兒園官方網站 — 一個溫馨歡樂的單頁 landing page，以藍色為主、黃色點綴的色系呈現。

## 功能介紹

- **Hero Banner** — 園所名稱 + 標語 + 預約參觀 CTA
- **教學理念** — 四大核心價值（愛與關懷、探索學習、多元發展、品格教育）
- **課程介紹** — 五大課程領域（語言發展、數學邏輯、藝術創作、體能活動、音樂律動）
- **未來發展** — 里程碑時間軸，桌機左右交錯、手機垂直排列
- **師資介紹** — 教師卡片網格，大頭照 + 姓名 + 職稱 + 專長標籤
- **預約參觀** — 線上預約表單（含前後端驗證、API 串接）
- **響應式設計** — 手機、平板、桌機皆可舒適瀏覽

## 技術棧

| 層級 | 技術 | 部署 |
|------|------|------|
| 前端 | React 18 + TypeScript + Vite + Tailwind CSS | Vercel |
| 後端 | Go 1.21+ + Gin | Railway |
| 資料庫 | PostgreSQL (Neon) | Neon |
| DB 版控 | golang-migrate | - |

## 專案結構

```
kingdergarten/
├── frontend/                    # React 前端
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/          # Header, Hero, Footer
│   │   │   ├── sections/        # TeachingPhilosophy, CourseIntro, FutureDev, TeacherShowcase
│   │   │   ├── booking/         # VisitBooking 表單
│   │   │   └── ui/              # SectionTitle, Button, Input
│   │   ├── hooks/               # useBookingForm
│   │   ├── lib/                 # API client
│   │   └── App.tsx
│   ├── tailwind.config.ts
│   └── package.json
│
├── backend/                     # Go 後端
│   ├── cmd/server/main.go       # Gin server 入口
│   ├── internal/
│   │   ├── handler/             # HTTP handlers
│   │   ├── model/               # 資料模型
│   │   ├── repository/          # DB 操作
│   │   └── service/             # 商業邏輯 + 驗證
│   └── migrations/              # 資料庫 migration
│
└── docs/superpowers/            # 設計與實作文件
    ├── specs/
    └── plans/
```

## 快速開始

### 前置需求

- Node.js 18+
- Go 1.21+
- PostgreSQL (可選，本地開發可用 Neon 遠端 DB)

### 前端

```bash
cd frontend
npm install
npm run dev
```

開啟 http://localhost:5173

### 後端

```bash
cd backend

# 設定環境變數
set DATABASE_URL=postgresql://user:password@host/db

# 執行
go run ./cmd/server/main.go
```

伺服器啟動在 http://localhost:8080

#### 環境變數

| 變數 | 預設值 | 說明 |
|------|--------|------|
| `DATABASE_URL` | - | PostgreSQL 連線字串（優先） |
| `DB_HOST` | `localhost` | 資料庫主機 |
| `DB_PORT` | `5432` | 資料庫埠號 |
| `DB_USER` | `postgres` | 資料庫使用者 |
| `DB_PASSWORD` | `postgres` | 資料庫密碼 |
| `DB_NAME` | `kingdergarten` | 資料庫名稱 |
| `DB_SSLMODE` | `disable` | SSL 模式 |
| `PORT` | `8080` | 伺服器埠號 |

也可在 `backend/.env` 中設定（godotenv 會自動載入）：

```
DATABASE_URL=postgresql://user:password@host/db
```

### 前端 API 設定

前端透過環境變數 `VITE_API_URL` 指定後端位置：

```bash
# frontend/.env
VITE_API_URL=http://localhost:8080
```

預設值為 `http://localhost:8080`。

## API 端點

| 方法 | 路徑 | 說明 |
|------|------|------|
| `GET` | `/api/health` | 健康檢查 |
| `POST` | `/api/v1/bookings` | 建立預約 |

### POST /api/v1/bookings

```json
{
  "name": "王大明",
  "phone": "0912345678",
  "email": "wang@example.com",
  "visit_date": "2026-06-15",
  "child_age": 4,
  "message": "希望上午參觀"
}
```

**成功回應 (201)**

```json
{
  "id": 1,
  "message": "預約成功，我們將盡快與您聯繫"
}
```

**驗證錯誤 (422)**

```json
{
  "error": "驗證失敗",
  "details": [
    { "field": "name", "message": "此欄位為必填" },
    { "field": "email", "message": "請輸入有效的電子郵件地址" }
  ]
}
```

## 測試

### 後端測試

```bash
cd backend
go test ./... -v
```

包含：
- 服務層驗證測試（姓名、電話、Email、日期、年齡）
- Handler 層 HTTP 測試（201、422、400）

### E2E 測試

使用 Playwright CLI 進行瀏覽器操作驗證：

```bash
npx playwright-cli open http://localhost:5173
npx playwright-cli snapshot
```

## 部署

### 前端 → Vercel

```bash
cd frontend
vercel --prod
```

設定環境變數 `VITE_API_URL` 指向後端 Railway 網址。

### 後端 → Railway

```bash
cd backend
railway up
```

設定環境變數 `DATABASE_URL` 指向 Neon PostgreSQL。
