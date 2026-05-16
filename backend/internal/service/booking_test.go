package service

import (
	"testing"

	"github.com/garyyang1016/kingdergarten/backend/internal/model"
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

func TestCreate_ValidRequest_CallsRepo(t *testing.T) {
	called := false
	svc := NewBookingService(&mockRepo{
		createFunc: func(req model.CreateBookingRequest) (*model.Booking, error) {
			called = true
			return &model.Booking{ID: 1, Name: req.Name}, nil
		},
	})
	result, errs := svc.Create(model.CreateBookingRequest{
		Name:      "Test",
		Phone:     "0912345678",
		Email:     "test@example.com",
		VisitDate: "2099-01-01",
		ChildAge:  4,
	})
	if errs != nil {
		t.Fatalf("expected no errors for valid request, got %+v", errs)
	}
	if !called {
		t.Fatal("expected repo.Create to be called")
	}
	if result.ID != 1 {
		t.Fatalf("expected ID 1, got %d", result.ID)
	}
}
