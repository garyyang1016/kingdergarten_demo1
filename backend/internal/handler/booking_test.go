package handler

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"

	"github.com/garyyang1016/kingdergarten/backend/internal/model"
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

	body, _ := json.Marshal(model.CreateBookingRequest{})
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
