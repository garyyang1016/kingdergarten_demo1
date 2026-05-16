package repository

import (
	"database/sql"
	"fmt"

	"github.com/garyyang1016/kingdergarten/backend/internal/model"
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
