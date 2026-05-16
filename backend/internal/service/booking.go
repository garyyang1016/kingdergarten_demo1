package service

import (
	"fmt"
	"net/mail"
	"regexp"
	"strings"
	"time"

	"github.com/garyyang1016/kingdergarten/backend/internal/model"
)

var phoneRegex = regexp.MustCompile(`^\d{8,20}$`)

type BookingRepository interface {
	Create(req model.CreateBookingRequest) (*model.Booking, error)
}

type BookingService struct {
	repo BookingRepository
}

func NewBookingService(repo BookingRepository) *BookingService {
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
	} else if !phoneRegex.MatchString(req.Phone) {
		errs = append(errs, model.ValidationError{Field: "phone", Message: "請輸入有效的電話號碼"})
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
		} else if parsed.Before(time.Now().UTC().Truncate(24 * time.Hour)) {
			errs = append(errs, model.ValidationError{Field: "visit_date", Message: "請選擇未來的日期"})
		}
	}

	if req.ChildAge < 2 || req.ChildAge > 6 {
		if req.ChildAge == 0 {
			errs = append(errs, model.ValidationError{Field: "child_age", Message: "此欄位為必填"})
		} else {
			errs = append(errs, model.ValidationError{Field: "child_age", Message: "幼兒年齡需介於 2 至 6 歲"})
		}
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
