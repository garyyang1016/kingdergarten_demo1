# 快樂陽光幼兒園 Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a kindergarten landing page with React frontend + Go API backend, featuring teaching philosophy, course intro, future development, teacher showcase, and visit booking sections.

**Architecture:** Monorepo with `frontend/` (React + Vite + Tailwind CSS) and `backend/` (Go + Gin + PostgreSQL). Frontend is a single-page scrollable site making API calls to the backend for booking submissions. Backend exposes REST API with database persistence via golang-migrate. Each side independently testable.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, Go 1.21+, Gin, PostgreSQL (Neon), golang-migrate, lib/pq

---

## File Structure

```
kingdergarten/
├── backend/
│   ├── cmd/server/main.go           # Gin entry point, routes, CORS
│   ├── internal/
│   │   ├── model/booking.go         # Booking struct
│   │   ├── repository/booking.go    # DB operations (INSERT)
│   │   ├── service/booking.go       # Validation logic
│   │   ├── handler/booking.go       # POST /api/v1/bookings
│   │   └── handler/health.go        # GET /api/health
│   ├── migrations/
│   │   ├── 000001_create_bookings.up.sql
│   │   └── 000001_create_bookings.down.sql
│   ├── go.mod
│   └── go.sum
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Hero.tsx
│   │   │   │   └── Footer.tsx
│   │   │   ├── sections/
│   │   │   │   ├── TeachingPhilosophy.tsx
│   │   │   │   ├── CourseIntroduction.tsx
│   │   │   │   ├── FutureDevelopment.tsx
│   │   │   │   └── TeacherShowcase.tsx
│   │   │   ├── booking/
│   │   │   │   └── VisitBooking.tsx
│   │   │   └── ui/
│   │   │       ├── SectionTitle.tsx
│   │   │       ├── Button.tsx
│   │   │       └── Input.tsx
│   │   ├── hooks/
│   │   │   └── useBookingForm.ts
│   │   ├── lib/
│   │   │   └── api.ts
│   │   ├── vite-env.d.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   └── package.json
└── docs/superpowers/plans/2026-05-16-kindergarten-landing-plan.md
```

---

## Group 1: Backend — Scaffolding & Database

### Task 1: Initialize Go module and create migration files

**Files:**
- Create: `backend/go.mod`
- Create: `backend/migrations/000001_create_bookings.up.sql`
- Create: `backend/migrations/000001_create_bookings.down.sql`

- [ ] **Step 1: Initialize Go module and create directories**

Run:
```bash
mkdir -p backend/cmd/server backend/internal/model backend/internal/repository backend/internal/service backend/internal/handler backend/migrations
cd backend && go mod init github.com/garyyang1016/kingdergarten/backend
```

Expected: Creates `backend/go.mod` with module path.

- [ ] **Step 2: Write the up migration**

Write `backend/migrations/000001_create_bookings.up.sql`:
```sql
CREATE TABLE IF NOT EXISTS bookings (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(50)  NOT NULL,
    phone       VARCHAR(20)  NOT NULL,
    email       VARCHAR(100) NOT NULL,
    visit_date  DATE         NOT NULL,
    child_age   SMALLINT     NOT NULL CHECK (child_age >= 2 AND child_age <= 6),
    message     TEXT,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
```

- [ ] **Step 3: Write the down migration**

Write `backend/migrations/000001_create_bookings.down.sql`:
```sql
DROP TABLE IF EXISTS bookings;
```

- [ ] **Step 4: Add Gin and lib/pq dependencies**

Run:
```bash
cd backend && go get github.com/gin-gonic/gin github.com/lib/pq github.com/golang-migrate/migrate/v4
```

Expected: `go.sum` created, deps in `go.mod`.

- [ ] **Step 5: Commit**

```bash
git add backend/go.mod backend/go.sum backend/migrations/
git commit -m "feat(backend): init Go module, add migration files and dependencies"
```

---

### Task 2: Model, Repository, and Database connection

**Files:**
- Create: `backend/internal/model/booking.go`
- Create: `backend/internal/repository/booking.go`

- [ ] **Step 1: Write the Booking model**

Write `backend/internal/model/booking.go`:
```go
package model

import "time"

type Booking struct {
	ID        int       `json:"id"`
	Name      string    `json:"name"`
	Phone     string    `json:"phone"`
	Email     string    `json:"email"`
	VisitDate string    `json:"visit_date"`
	ChildAge  int       `json:"child_age"`
	Message   string    `json:"message,omitempty"`
	CreatedAt time.Time `json:"created_at"`
}

type CreateBookingRequest struct {
	Name      string `json:"name"`
	Phone     string `json:"phone"`
	Email     string `json:"email"`
	VisitDate string `json:"visit_date"`
	ChildAge  int    `json:"child_age"`
	Message   string `json:"message,omitempty"`
}

type ValidationError struct {
	Field   string `json:"field"`
	Message string `json:"message"`
}
```

- [ ] **Step 2: Write the repository**

Write `backend/internal/repository/booking.go`:
```go
package repository

import (
	"database/sql"
	"fmt"

	"kingdergarten/backend/internal/model"
)

type BookingRepository struct {
	db *sql.DB
}

func NewBookingRepository(db *sql.DB) *BookingRepository {
	return &BookingRepository{db: db}
}

func (r *BookingRepository) Create(req model.CreateBookingRequest) (*model.Booking, error) {
	var b model.Booking
	err := r.db.QueryRow(
		`INSERT INTO bookings (name, phone, email, visit_date, child_age, message)
		 VALUES ($1, $2, $3, $4, $5, $6)
		 RETURNING id, name, phone, email, visit_date, child_age, message, created_at`,
		req.Name, req.Phone, req.Email, req.VisitDate, req.ChildAge, req.Message,
	).Scan(&b.ID, &b.Name, &b.Phone, &b.Email, &b.VisitDate, &b.ChildAge, &b.Message, &b.CreatedAt)
	if err != nil {
		return nil, fmt.Errorf("insert booking: %w", err)
	}
	return &b, nil
}
```

- [ ] **Step 3: Commit**

```bash
git add backend/internal/model/booking.go backend/internal/repository/booking.go
git commit -m "feat(backend): add Booking model and repository"
```

---

### Task 3: Service layer

**Files:**
- Create: `backend/internal/service/booking.go`

- [ ] **Step 1: Write the service with validation**

Write `backend/internal/service/booking.go`:
```go
package service

import (
	"fmt"
	"net/mail"
	"regexp"
	"strings"
	"time"

	"kingdergarten/backend/internal/model"
	"kingdergarten/backend/internal/repository"
)

type BookingService struct {
	repo *repository.BookingRepository
}

func NewBookingService(repo *repository.BookingRepository) *BookingService {
	return &BookingService{repo: repo}
}

func (s *BookingService) Create(req model.CreateBookingRequest) (*model.Booking, []model.ValidationError) {
	var errs []model.ValidationError

	req.Name = strings.TrimSpace(req.Name)
	req.Phone = strings.TrimSpace(req.Phone)
	req.Email = strings.TrimSpace(req.Email)
	req.VisitDate = strings.TrimSpace(req.VisitDate)

	if req.Name == "" {
		errs = append(errs, model.ValidationError{Field: "name", Message: "此欄位為必填"})
	}

	if req.Phone == "" {
		errs = append(errs, model.ValidationError{Field: "phone", Message: "此欄位為必填"})
	} else {
		re := regexp.MustCompile(`^\d{8,20}$`)
		if !re.MatchString(req.Phone) {
			errs = append(errs, model.ValidationError{Field: "phone", Message: "請輸入有效的電話號碼"})
		}
	}

	if req.Email == "" {
		errs = append(errs, model.ValidationError{Field: "email", Message: "此欄位為必填"})
	} else if _, err := mail.ParseAddress(req.Email); err != nil {
		errs = append(errs, model.ValidationError{Field: "email", Message: "請輸入有效的電子郵件地址"})
	}

	if req.VisitDate == "" {
		errs = append(errs, model.ValidationError{Field: "visit_date", Message: "此欄位為必填"})
	} else {
		parsed, err := time.Parse("2006-01-02", req.VisitDate)
		if err != nil {
			errs = append(errs, model.ValidationError{Field: "visit_date", Message: "請輸入有效的日期格式"})
		} else if parsed.Before(time.Now().Truncate(24 * time.Hour)) {
			errs = append(errs, model.ValidationError{Field: "visit_date", Message: "請選擇未來的日期"})
		}
	}

	if req.ChildAge == 0 {
		errs = append(errs, model.ValidationError{Field: "child_age", Message: "此欄位為必填"})
	} else if req.ChildAge < 2 || req.ChildAge > 6 {
		errs = append(errs, model.ValidationError{Field: "child_age", Message: "幼兒年齡需介於 2 至 6 歲"})
	}

	if len(errs) > 0 {
		return nil, errs
	}

	booking, err := s.repo.Create(req)
	if err != nil {
		return nil, []model.ValidationError{{Field: "general", Message: fmt.Sprintf("系統錯誤：%v", err)}}
	}

	return booking, nil
}
```

- [ ] **Step 2: Commit**

```bash
git add backend/internal/service/booking.go
git commit -m "feat(backend): add booking service with validation"
```

---

### Task 4: HTTP handlers

**Files:**
- Create: `backend/internal/handler/booking.go`
- Create: `backend/internal/handler/health.go`

- [ ] **Step 1: Write the booking handler**

Write `backend/internal/handler/booking.go`:
```go
package handler

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"kingdergarten/backend/internal/model"
	"kingdergarten/backend/internal/service"
)

type BookingHandler struct {
	svc *service.BookingService
}

func NewBookingHandler(svc *service.BookingService) *BookingHandler {
	return &BookingHandler{svc: svc}
}

func (h *BookingHandler) Create(c *gin.Context) {
	var req model.CreateBookingRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "無效的請求格式"})
		return
	}

	booking, errs := h.svc.Create(req)
	if errs != nil {
		c.JSON(http.StatusUnprocessableEntity, gin.H{
			"error":   "validation failed",
			"details": errs,
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"id":      booking.ID,
		"message": "預約成功，我們將盡快與您聯繫",
	})
}
```

- [ ] **Step 2: Write the health handler**

Write `backend/internal/handler/health.go`:
```go
package handler

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func HealthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"status": "ok"})
}
```

- [ ] **Step 3: Commit**

```bash
git add backend/internal/handler/booking.go backend/internal/handler/health.go
git commit -m "feat(backend): add HTTP handlers for booking and health"
```

---

### Task 5: Database connection helper, CORS middleware, and main entry point

**Files:**
- Create: `backend/cmd/server/main.go`

- [ ] **Step 1: Write the main server file**

Write `backend/cmd/server/main.go`:
```go
package main

import (
	"database/sql"
	"fmt"
	"log"
	"os"

	"github.com/gin-gonic/gin"
	_ "github.com/lib/pq"

	"kingdergarten/backend/internal/handler"
	"kingdergarten/backend/internal/repository"
	"kingdergarten/backend/internal/service"
)

func main() {
	dbHost := getEnv("DB_HOST", "localhost")
	dbPort := getEnv("DB_PORT", "5432")
	dbUser := getEnv("DB_USER", "postgres")
	dbPassword := getEnv("DB_PASSWORD", "postgres")
	dbName := getEnv("DB_NAME", "kingdergarten")
	dbSSLMode := getEnv("DB_SSLMODE", "disable")
	port := getEnv("PORT", "8080")

	dsn := fmt.Sprintf(
		"host=%s port=%s user=%s password=%s dbname=%s sslmode=%s",
		dbHost, dbPort, dbUser, dbPassword, dbName, dbSSLMode,
	)

	// Use direct connection string if DATABASE_URL is set (for Railway/Neon)
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL != "" {
		dsn = dbURL
	}

	db, err := sql.Open("postgres", dsn)
	if err != nil {
		log.Fatalf("failed to open database: %v", err)
	}
	defer db.Close()

	if err := db.Ping(); err != nil {
		log.Fatalf("failed to ping database: %v", err)
	}
	log.Println("Database connected successfully")

	bookingRepo := repository.NewBookingRepository(db)
	bookingSvc := service.NewBookingService(bookingRepo)
	bookingHandler := handler.NewBookingHandler(bookingSvc)

	r := gin.Default()

	r.Use(corsMiddleware())

	r.GET("/api/health", handler.HealthCheck)
	r.POST("/api/v1/bookings", bookingHandler.Create)

	log.Printf("Server starting on port %s", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatalf("failed to start server: %v", err)
	}
}

func corsMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	}
}

func getEnv(key, fallback string) string {
	if value, ok := os.LookupEnv(key); ok {
		return value
	}
	return fallback
}
```

- [ ] **Step 2: Verify backend compiles**

Run:
```bash
cd backend && go build ./...
```

Expected: No errors, binary compiles.

- [ ] **Step 3: Commit**

```bash
git add backend/cmd/server/main.go
git commit -m "feat(backend): add main server with CORS, routes, and DB connection"
```

---

## Group 2: Backend — Tests

### Task 6: Write and run backend tests

**Files:**
- Create: `backend/internal/service/booking_test.go`

- [ ] **Step 1: Write service tests**

Write `backend/internal/service/booking_test.go`:
```go
package service

import (
	"testing"

	"kingdergarten/backend/internal/model"
)

type mockRepo struct {
	createFunc func(req model.CreateBookingRequest) (*model.Booking, error)
}

func (m *mockRepo) Create(req model.CreateBookingRequest) (*model.Booking, error) {
	return m.createFunc(req)
}

func TestCreate_EmptyName_ReturnsError(t *testing.T) {
	svc := NewBookingService(&mockRepo{})
	_, errs := svc.Create(model.CreateBookingRequest{
		Phone:     "0912345678",
		Email:     "test@example.com",
		VisitDate: "2099-01-01",
		ChildAge:  4,
	})
	if len(errs) == 0 {
		t.Fatal("expected validation error for empty name")
	}
	found := false
	for _, e := range errs {
		if e.Field == "name" {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("expected name field error, got %+v", errs)
	}
}

func TestCreate_InvalidEmail_ReturnsError(t *testing.T) {
	svc := NewBookingService(&mockRepo{})
	_, errs := svc.Create(model.CreateBookingRequest{
		Name:      "Test",
		Phone:     "0912345678",
		Email:     "notanemail",
		VisitDate: "2099-01-01",
		ChildAge:  4,
	})
	found := false
	for _, e := range errs {
		if e.Field == "email" && e.Message == "請輸入有效的電子郵件地址" {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("expected email validation error, got %+v", errs)
	}
}

func TestCreate_InvalidPhone_ReturnsError(t *testing.T) {
	svc := NewBookingService(&mockRepo{})
	_, errs := svc.Create(model.CreateBookingRequest{
		Name:      "Test",
		Phone:     "123",
		Email:     "test@example.com",
		VisitDate: "2099-01-01",
		ChildAge:  4,
	})
	found := false
	for _, e := range errs {
		if e.Field == "phone" && e.Message == "請輸入有效的電話號碼" {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("expected phone validation error, got %+v", errs)
	}
}

func TestCreate_PastDate_ReturnsError(t *testing.T) {
	svc := NewBookingService(&mockRepo{})
	_, errs := svc.Create(model.CreateBookingRequest{
		Name:      "Test",
		Phone:     "0912345678",
		Email:     "test@example.com",
		VisitDate: "2020-01-01",
		ChildAge:  4,
	})
	found := false
	for _, e := range errs {
		if e.Field == "visit_date" && e.Message == "請選擇未來的日期" {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("expected past date validation error, got %+v", errs)
	}
}

func TestCreate_InvalidChildAge_ReturnsError(t *testing.T) {
	svc := NewBookingService(&mockRepo{})
	_, errs := svc.Create(model.CreateBookingRequest{
		Name:      "Test",
		Phone:     "0912345678",
		Email:     "test@example.com",
		VisitDate: "2099-01-01",
		ChildAge:  1,
	})
	found := false
	for _, e := range errs {
		if e.Field == "child_age" {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("expected child_age validation error, got %+v", errs)
	}
}
```

Note: The `mockRepo` needs to wrap repository because `NewBookingService` takes `*repository.BookingRepository`. Update service to accept an interface instead. Let's refactor:

Replace `backend/internal/service/booking.go` service struct:
```go
type BookingRepository interface {
	Create(req model.CreateBookingRequest) (*model.Booking, error)
}

type BookingService struct {
	repo BookingRepository
}
```

- [ ] **Step 2: Update service to use interface**

Edit `backend/internal/service/booking.go`: change the struct field type from `*repository.BookingRepository` to `BookingRepository` interface. Add the interface definition above the struct. Remove the import of the repository package since we use the model directly.

- [ ] **Step 3: Run tests to verify they fail (TDD red phase)**

```bash
cd backend && go test ./internal/service/ -v
```

Expected: Tests fail because `mockRepo` type doesn't satisfy the interface correctly. Fix `mockRepo` to match:

```go
type mockRepo struct {
	createFunc func(req model.CreateBookingRequest) (*model.Booking, error)
}

func (m *mockRepo) Create(req model.CreateBookingRequest) (*model.Booking, error) {
	return m.createFunc(req)
}
```

Run again. Expected: All 5 tests PASS.

- [ ] **Step 4: Commit**

```bash
git add backend/internal/service/booking.go backend/internal/service/booking_test.go
git commit -m "test(backend): add booking service validation tests"
```

---

## Group 3: Frontend — Scaffolding

### Task 7: Scaffold React + Vite project, install dependencies, configure Tailwind

- [ ] **Step 1: Create Vite project**

```bash
npm create vite@latest frontend -- --template react-ts
cd frontend && npm install
```

Expected: `frontend/` directory created with React + TypeScript template.

- [ ] **Step 2: Install Tailwind CSS and dependencies**

```bash
cd frontend && npm install -D tailwindcss @tailwindcss/vite
```

- [ ] **Step 3: Configure Vite to use Tailwind**

Write `frontend/vite.config.ts`:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

- [ ] **Step 4: Write Tailwind config**

Write `frontend/tailwind.config.ts`:
```ts
import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blue: {
          50: "#EDF5FC",
          100: "#D6E9F8",
          400: "#6AB0F3",
          600: "#4A90D9",
          800: "#2B5A8C",
          900: "#1E3A5F",
        },
        yellow: {
          50: "#FFFDF5",
          100: "#FFF3CD",
          300: "#F9E076",
          500: "#F5C842",
          700: "#D4A017",
        },
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', "sans-serif"],
      },
      borderRadius: {
        xl: "16px",
      },
    },
  },
  plugins: [],
} satisfies Config;
```

- [ ] **Step 5: Set up global CSS with Tailwind directives and Google Fonts**

Write `frontend/src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;800&display=swap');
@import "tailwindcss";
@config "../tailwind.config.ts";

html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 6: Update index.html with Noto Sans TC font preload**

Edit `frontend/index.html`: add `<link rel="preconnect" href="https://fonts.googleapis.com">` and `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` in `<head>`.

- [ ] **Step 7: Verify dev server starts**

```bash
cd frontend && npx vite build 2>&1 | head -20
```

Expected: Build succeeds with no errors.

- [ ] **Step 8: Commit**

```bash
git add frontend/
git commit -m "feat(frontend): scaffold React+Vite project with Tailwind CSS"
```

---

## Group 4: Frontend — UI Components

### Task 8: Build shared UI components (SectionTitle, Button, Input)

**Files:**
- Create: `frontend/src/components/ui/SectionTitle.tsx`
- Create: `frontend/src/components/ui/Button.tsx`
- Create: `frontend/src/components/ui/Input.tsx`

- [ ] **Step 1: Write SectionTitle component**

Write `frontend/src/components/ui/SectionTitle.tsx`:
```tsx
interface SectionTitleProps {
  children: React.ReactNode;
}

export default function SectionTitle({ children }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <div className="w-1 h-8 bg-blue-600 rounded-full" />
      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
      <h2 className="text-3xl font-bold text-blue-900">{children}</h2>
    </div>
  );
}
```

- [ ] **Step 2: Write Button component**

Write `frontend/src/components/ui/Button.tsx`:
```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "accent";
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  loading = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "rounded-xl px-8 py-3 font-bold text-base transition-all duration-200 disabled:opacity-50 inline-flex items-center gap-2";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-800",
    accent: "bg-yellow-500 text-blue-900 hover:bg-yellow-700",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
```

- [ ] **Step 3: Write Input component**

Write `frontend/src/components/ui/Input.tsx`:
```tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function Input({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-blue-900">
        {label}
      </label>
      <input
        id={id}
        className={`rounded-xl border-2 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 ${
          error ? "border-red-400" : "border-gray-200"
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 mt-0.5">{error}</span>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add frontend/src/components/ui/
git commit -m "feat(frontend): add UI components (SectionTitle, Button, Input)"
```

---

### Task 9: Build layout components (Header, Hero, Footer)

**Files:**
- Create: `frontend/src/components/layout/Header.tsx`
- Create: `frontend/src/components/layout/Hero.tsx`
- Create: `frontend/src/components/layout/Footer.tsx`

- [ ] **Step 1: Write Header component**

Write `frontend/src/components/layout/Header.tsx`:
```tsx
import { useState } from "react";

const NAV_ITEMS = [
  { label: "教學理念", href: "#philosophy" },
  { label: "課程介紹", href: "#courses" },
  { label: "未來發展", href: "#future" },
  { label: "師資介紹", href: "#teachers" },
  { label: "預約參觀", href: "#booking" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-blue-600 text-white z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-extrabold tracking-wide">
          ☀️ 快樂陽光幼兒園
        </a>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-yellow-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="選單"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-blue-800 px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-yellow-300 transition-colors"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
```

- [ ] **Step 2: Write Hero component**

Write `frontend/src/components/layout/Hero.tsx`:
```tsx
export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-blue-400 text-white pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
          快樂陽光幼兒園
        </h1>
        <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          讓每個孩子，在陽光下快樂成長 🌱
        </p>
        <a
          href="#booking"
          className="inline-block bg-yellow-500 text-blue-900 font-bold rounded-xl px-10 py-4 text-lg hover:bg-yellow-700 transition-colors shadow-lg"
        >
          預約參觀 →
        </a>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-yellow-300/20 rounded-full blur-xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-yellow-300/10 rounded-full blur-xl" />
    </section>
  );
}
```

- [ ] **Step 3: Write Footer component**

Write `frontend/src/components/layout/Footer.tsx`:
```tsx
export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">☀️ 快樂陽光幼兒園</h3>
          <p className="text-sm opacity-80">
            讓每個孩子在陽光下快樂成長
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-2">聯絡資訊</h4>
          <ul className="text-sm opacity-80 space-y-1">
            <li>📞 (02) 1234-5678</li>
            <li>📧 happysun@example.com</li>
            <li>📍 台北市陽光路 88 號</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-2">追蹤我們</h4>
          <div className="flex gap-3 text-2xl opacity-80">
            <span>📘</span>
            <span>📷</span>
            <span>🎬</span>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-8 pt-6 border-t border-blue-800 text-center text-sm opacity-60">
        © 2026 快樂陽光幼兒園 All Rights Reserved.
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add frontend/src/components/layout/
git commit -m "feat(frontend): add layout components (Header, Hero, Footer)"
```

---

## Group 5: Frontend — Content Sections

### Task 10: Build TeachingPhilosophy section

**Files:**
- Create: `frontend/src/components/sections/TeachingPhilosophy.tsx`

- [ ] **Step 1: Write TeachingPhilosophy component**

Write `frontend/src/components/sections/TeachingPhilosophy.tsx`:
```tsx
import SectionTitle from "../ui/SectionTitle";

const VALUES = [
  { icon: "❤️", title: "愛與關懷", desc: "在溫暖的環境中建立安全感與信任感" },
  { icon: "🔍", title: "探索學習", desc: "透過遊戲與探索激發好奇心與創造力" },
  { icon: "🌱", title: "多元發展", desc: "重視每個孩子的獨特潛能與成長節奏" },
  { icon: "⭐", title: "品格教育", desc: "培養尊重、分享、感恩的優良品格" },
];

export default function TeachingPhilosophy() {
  return (
    <section id="philosophy" className="py-16 md:py-24 bg-blue-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle>教學理念</SectionTitle>
        <p className="text-gray-600 mb-10 max-w-2xl">
          我們相信每個孩子都是獨特的種子，在適當的陽光、空氣與水分下，都能綻放屬於自己的光芒。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-3">{v.icon}</div>
              <h3 className="font-bold text-blue-900 mb-2">{v.title}</h3>
              <p className="text-sm text-gray-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/sections/TeachingPhilosophy.tsx
git commit -m "feat(frontend): add TeachingPhilosophy section"
```

---

### Task 11: Build CourseIntroduction section

**Files:**
- Create: `frontend/src/components/sections/CourseIntroduction.tsx`

- [ ] **Step 1: Write CourseIntroduction component**

Write `frontend/src/components/sections/CourseIntroduction.tsx`:
```tsx
import SectionTitle from "../ui/SectionTitle";

const COURSES = [
  { icon: "🔤", title: "語言發展", desc: "注音符號、繪本閱讀、口語表達" },
  { icon: "🔢", title: "數學邏輯", desc: "數感建立、形狀辨識、邏輯推理遊戲" },
  { icon: "🎨", title: "藝術創作", desc: "繪畫、黏土、剪貼，發揮無限想像力" },
  { icon: "🤸", title: "體能活動", desc: "戶外遊戲、體操、協調性訓練" },
  { icon: "🎵", title: "音樂律動", desc: "節奏打擊、唱歌律動、樂器探索" },
];

export default function CourseIntroduction() {
  return (
    <section id="courses" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle>課程介紹</SectionTitle>
        <p className="text-gray-600 mb-10 max-w-2xl">
          我們提供多元豐富的課程設計，讓孩子在不同領域中探索興趣、發展能力。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COURSES.map((c) => (
            <div
              key={c.title}
              className="bg-white rounded-xl p-6 text-center border border-gray-100 hover:border-blue-200 transition-colors"
            >
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className="font-bold text-blue-900 mb-2">{c.title}</h3>
              <p className="text-xs text-gray-500">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/sections/CourseIntroduction.tsx
git commit -m "feat(frontend): add CourseIntroduction section"
```

---

### Task 12: Build FutureDevelopment section

**Files:**
- Create: `frontend/src/components/sections/FutureDevelopment.tsx`

- [ ] **Step 1: Write FutureDevelopment component**

Write `frontend/src/components/sections/FutureDevelopment.tsx`:
```tsx
import SectionTitle from "../ui/SectionTitle";

const MILESTONES = [
  { year: "2026 Q1", title: "雙語教學導入", desc: "引進中英文沉浸式教學環境" },
  { year: "2026 Q3", title: "科技教室建置", desc: "建置互動式數位學習空間" },
  { year: "2027 Q1", title: "戶外探索園區", desc: "擴建自然探索與生態觀察區" },
  { year: "2027 Q3", title: "社區共學網絡", desc: "串聯在地資源，建立社區共學平台" },
];

export default function FutureDevelopment() {
  return (
    <section id="future" className="py-16 md:py-24 bg-yellow-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle>未來發展</SectionTitle>
        <p className="text-gray-600 mb-10 max-w-2xl">
          我們持續規劃與成長，為孩子們打造更優質的學習環境。
        </p>

        <div className="relative">
          {/* Center line - desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-1/2" />
          {/* Center line - mobile */}
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-0.5 bg-blue-200" />

          {MILESTONES.map((m, i) => (
            <div
              key={m.year}
              className={`relative flex items-start mb-12 md:mb-16 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-yellow-500 rounded-full border-4 border-white shadow z-10" />

              {/* Content */}
              <div
                className={`ml-10 md:ml-0 md:w-[calc(50%-32px)] ${
                  i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                }`}
              >
                <span className="inline-block bg-yellow-100 text-blue-900 font-bold text-xs px-3 py-1 rounded-full mb-2">
                  {m.year}
                </span>
                <h3 className="text-lg font-bold text-blue-900 mb-1">
                  {m.title}
                </h3>
                <p className="text-sm text-gray-500">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/sections/FutureDevelopment.tsx
git commit -m "feat(frontend): add FutureDevelopment section with timeline"
```

---

### Task 13: Build TeacherShowcase section

**Files:**
- Create: `frontend/src/components/sections/TeacherShowcase.tsx`

- [ ] **Step 1: Write TeacherShowcase component**

Write `frontend/src/components/sections/TeacherShowcase.tsx`:
```tsx
import SectionTitle from "../ui/SectionTitle";

const TEACHERS = [
  { name: "王美華", title: "園長", tags: ["幼兒教育", "園務管理"], color: "bg-blue-100" },
  { name: "李明慧", title: "主教老師", tags: ["語言發展", "繪本教學"], color: "bg-yellow-100" },
  { name: "張雅婷", title: "主教老師", tags: ["藝術創作", "感統訓練"], color: "bg-blue-100" },
  { name: "陳志豪", title: "體能老師", tags: ["體能活動", "戶外教學"], color: "bg-yellow-100" },
];

export default function TeacherShowcase() {
  return (
    <section id="teachers" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle>師資介紹</SectionTitle>
        <p className="text-gray-600 mb-10 max-w-2xl">
          我們擁有一群專業、熱情、有愛心的師資團隊，陪伴孩子健康快樂地成長。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEACHERS.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border border-gray-100"
            >
              <div
                className={`w-20 h-20 ${t.color} rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-blue-600`}
              >
                {t.name[0]}
              </div>
              <h3 className="font-bold text-blue-900">{t.name}</h3>
              <p className="text-sm text-blue-600 font-medium mb-3">
                {t.title}
              </p>
              <div className="flex flex-wrap gap-1.5 justify-center">
                {t.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-blue-50 text-blue-800 text-xs px-2.5 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/sections/TeacherShowcase.tsx
git commit -m "feat(frontend): add TeacherShowcase section"
```

---

## Group 6: Frontend — API Client and Booking Form

### Task 14: Write API client and booking form hook

**Files:**
- Create: `frontend/src/lib/api.ts`
- Create: `frontend/src/hooks/useBookingForm.ts`

- [ ] **Step 1: Write API client**

Write `frontend/src/lib/api.ts`:
```ts
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  visit_date: string;
  child_age: number;
  message: string;
}

export interface BookingResponse {
  id: number;
  message: string;
}

export interface ValidationDetail {
  field: string;
  message: string;
}

export interface ApiError {
  error: string;
  details?: ValidationDetail[];
}

export async function submitBooking(
  data: BookingFormData
): Promise<BookingResponse> {
  const res = await fetch(`${API_BASE}/api/v1/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err: ApiError = await res.json();
    throw err;
  }

  return res.json();
}
```

- [ ] **Step 2: Write useBookingForm hook**

Write `frontend/src/hooks/useBookingForm.ts`:
```ts
import { useState } from "react";
import { BookingFormData, submitBooking, ValidationDetail } from "../lib/api";

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  visit_date?: string;
  child_age?: string;
  message?: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{8,20}$/;

export function useBookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    phone: "",
    email: "",
    visit_date: "",
    child_age: 0,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState("");

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!formData.name.trim()) e.name = "此欄位為必填";
    if (!formData.phone.trim()) e.phone = "此欄位為必填";
    else if (!PHONE_REGEX.test(formData.phone)) e.phone = "請輸入有效的電話號碼";
    if (!formData.email.trim()) e.email = "此欄位為必填";
    else if (!EMAIL_REGEX.test(formData.email)) e.email = "請輸入有效的電子郵件地址";
    if (!formData.visit_date) e.visit_date = "此欄位為必填";
    else if (new Date(formData.visit_date) < new Date(new Date().toDateString()))
      e.visit_date = "請選擇未來的日期";
    if (!formData.child_age) e.child_age = "此欄位為必填";
    return e;
  }

  function handleChange(field: keyof BookingFormData, value: string | number) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit() {
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    setServerError("");

    try {
      await submitBooking(formData);
      setStatus("success");
    } catch (err: unknown) {
      const apiErr = err as { error?: string; details?: ValidationDetail[] };
      if (apiErr.details) {
        const fieldErrors: FormErrors = {};
        apiErr.details.forEach((d) => {
          if (d.field in fieldErrors) {
            fieldErrors[d.field as keyof FormErrors] = d.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        setServerError(apiErr.error || "連線異常，請稍後再試");
      }
      setStatus("error");
    }
  }

  function reset() {
    setFormData({ name: "", phone: "", email: "", visit_date: "", child_age: 0, message: "" });
    setErrors({});
    setStatus("idle");
    setServerError("");
  }

  return {
    formData,
    errors,
    status,
    serverError,
    handleChange,
    handleSubmit,
    reset,
  };
}
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/lib/api.ts frontend/src/hooks/useBookingForm.ts
git commit -m "feat(frontend): add API client and booking form hook"
```

---

### Task 15: Build VisitBooking component

**Files:**
- Create: `frontend/src/components/booking/VisitBooking.tsx`
- Modify: (nothing else)

- [ ] **Step 1: Write VisitBooking component**

Write `frontend/src/components/booking/VisitBooking.tsx`:
```tsx
import SectionTitle from "../ui/SectionTitle";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useBookingForm } from "../../hooks/useBookingForm";

export default function VisitBooking() {
  const { formData, errors, status, serverError, handleChange, handleSubmit, reset } =
    useBookingForm();

  if (status === "success") {
    return (
      <section id="booking" className="py-16 md:py-24 bg-yellow-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-blue-900 mb-2">預約成功！</h2>
          <p className="text-gray-600 mb-6">
            感謝您的預約！我們將盡快與您聯繫確認參觀時間。
          </p>
          <Button variant="primary" onClick={reset}>
            再次預約
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 md:py-24 bg-yellow-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="lg:w-2/5">
            <SectionTitle>預約參觀</SectionTitle>
            <p className="text-gray-600 mb-4">
              歡迎預約參觀快樂陽光幼兒園！請填寫以下資料，我們將儘快與您聯繫安排參觀時間。
            </p>
            <div className="bg-white rounded-xl p-5 shadow-sm space-y-2 text-sm text-gray-500">
              <p>📞 (02) 1234-5678</p>
              <p>📧 happysun@example.com</p>
              <p>📍 台北市陽光路 88 號</p>
              <p>🕐 週一至週五 08:00-18:00</p>
            </div>
          </div>

          <div className="lg:w-3/5 w-full">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  id="name"
                  label="家長姓名 *"
                  placeholder="請輸入姓名"
                  value={formData.name}
                  error={errors.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
                <Input
                  id="phone"
                  label="聯絡電話 *"
                  placeholder="請輸入電話"
                  value={formData.phone}
                  error={errors.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                />
                <Input
                  id="email"
                  label="電子郵件 *"
                  placeholder="請輸入 Email"
                  value={formData.email}
                  error={errors.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
                <Input
                  id="visit_date"
                  label="希望參觀日期 *"
                  type="date"
                  value={formData.visit_date}
                  error={errors.visit_date}
                  onChange={(e) => handleChange("visit_date", e.target.value)}
                />
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="child_age"
                    className="text-sm font-medium text-blue-900"
                  >
                    幼兒年齡 *
                  </label>
                  <select
                    id="child_age"
                    value={formData.child_age || ""}
                    onChange={(e) =>
                      handleChange("child_age", Number(e.target.value))
                    }
                    className={`rounded-xl border-2 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 ${
                      errors.child_age ? "border-red-400" : "border-gray-200"
                    }`}
                  >
                    <option value="">請選擇年齡</option>
                    {[2, 3, 4, 5, 6].map((age) => (
                      <option key={age} value={age}>
                        {age} 歲
                      </option>
                    ))}
                  </select>
                  {errors.child_age && (
                    <span className="text-xs text-red-500 mt-0.5">
                      {errors.child_age}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-blue-900"
                  >
                    留言（選填）
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="如有特殊需求或想詢問的事項，請在此留言"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className="rounded-xl border-2 border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 resize-none"
                  />
                </div>
              </div>

              {serverError && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl">
                  {serverError}
                </div>
              )}

              <Button
                variant="accent"
                loading={status === "loading"}
                className="w-full mt-6 justify-center"
                onClick={handleSubmit}
              >
                送出預約
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/booking/VisitBooking.tsx
git commit -m "feat(frontend): add VisitBooking form component"
```

---

## Group 7: Frontend — Integration

### Task 16: Integrate all components in App.tsx

**Files:**
- Modify: `frontend/src/App.tsx`

- [ ] **Step 1: Replace default App.tsx**

Write `frontend/src/App.tsx`:
```tsx
import Header from "./components/layout/Header";
import Hero from "./components/layout/Hero";
import TeachingPhilosophy from "./components/sections/TeachingPhilosophy";
import CourseIntroduction from "./components/sections/CourseIntroduction";
import FutureDevelopment from "./components/sections/FutureDevelopment";
import TeacherShowcase from "./components/sections/TeacherShowcase";
import VisitBooking from "./components/booking/VisitBooking";
import Footer from "./components/layout/Footer";

export default function App() {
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

- [ ] **Step 2: Verify frontend build succeeds**

```bash
cd frontend && npx vite build
```

Expected: Success with no errors.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/App.tsx
git commit -m "feat(frontend): integrate all sections in App"
```

---

## Group 8: Backend — Handler Tests

### Task 17: Write and run handler tests

**Files:**
- Create: `backend/internal/handler/booking_test.go`

- [ ] **Step 1: Write handler integration test**

Write `backend/internal/handler/booking_test.go`:
```go
package handler

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"

	"kingdergarten/backend/internal/model"
)

type mockSvc struct {
	createFunc func(req model.CreateBookingRequest) (*model.Booking, []model.ValidationError)
}

func (m *mockSvc) Create(req model.CreateBookingRequest) (*model.Booking, []model.ValidationError) {
	return m.createFunc(req)
}

func setupRouter(h *BookingHandler) *gin.Engine {
	gin.SetMode(gin.TestMode)
	r := gin.New()
	r.POST("/api/v1/bookings", h.Create)
	return r
}

func TestCreateBooking_ValidRequest_Returns201(t *testing.T) {
	svc := &mockSvc{
		createFunc: func(req model.CreateBookingRequest) (*model.Booking, []model.ValidationError) {
			return &model.Booking{ID: 1}, nil
		},
	}
	handler := NewBookingHandler(svc)
	router := setupRouter(handler)

	body, _ := json.Marshal(model.CreateBookingRequest{
		Name: "Test", Phone: "0912345678", Email: "a@b.com",
		VisitDate: "2099-01-01", ChildAge: 4,
	})
	req := httptest.NewRequest("POST", "/api/v1/bookings", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusCreated {
		t.Fatalf("expected 201, got %d: %s", w.Code, w.Body.String())
	}

	var resp map[string]interface{}
	json.Unmarshal(w.Body.Bytes(), &resp)
	if resp["id"] != float64(1) {
		t.Fatalf("expected id 1, got %v", resp["id"])
	}
}

func TestCreateBooking_ValidationError_Returns422(t *testing.T) {
	svc := &mockSvc{
		createFunc: func(req model.CreateBookingRequest) (*model.Booking, []model.ValidationError) {
			return nil, []model.ValidationError{
				{Field: "name", Message: "此欄位為必填"},
			}
		},
	}
	handler := NewBookingHandler(svc)
	router := setupRouter(handler)

	body, _ := json.Marshal(model.CreateBookingRequest{
		Name: "", Phone: "0912345678", Email: "a@b.com",
		VisitDate: "2099-01-01", ChildAge: 4,
	})
	req := httptest.NewRequest("POST", "/api/v1/bookings", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusUnprocessableEntity {
		t.Fatalf("expected 422, got %d: %s", w.Code, w.Body.String())
	}
}

func TestCreateBooking_InvalidJSON_Returns400(t *testing.T) {
	svc := &mockSvc{}
	handler := NewBookingHandler(svc)
	router := setupRouter(handler)

	req := httptest.NewRequest("POST", "/api/v1/bookings",
		bytes.NewReader([]byte("{invalid")))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusBadRequest {
		t.Fatalf("expected 400, got %d: %s", w.Code, w.Body.String())
	}
}
```

- [ ] **Step 2: Update service interface in handler**

The handler was written with `*service.BookingService`, but the test uses a mock. The number of handler needs to accept an interface. Update `backend/internal/handler/booking.go`:

Replace `svc *service.BookingService` with an interface `BookingService`:

```go
type BookingService interface {
	Create(req model.CreateBookingRequest) (*model.Booking, []model.ValidationError)
}
```

Change the handler to use this interface instead of concrete type, and remove the `service` import.

- [ ] **Step 3: Run all backend tests**

```bash
cd backend && go test ./... -v
```

Expected: All tests PASS (service tests + handler tests).

- [ ] **Step 4: Commit**

```bash
git add backend/internal/handler/
git commit -m "test(backend): add handler tests with mock service"
```
