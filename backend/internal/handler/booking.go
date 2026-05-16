package handler

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"github.com/garyyang1016/kingdergarten/backend/internal/model"
)

type BookingService interface {
	Create(req model.CreateBookingRequest) (*model.Booking, []model.ValidationError)
}

type BookingHandler struct {
	svc BookingService
}

func NewBookingHandler(svc BookingService) *BookingHandler {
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
