package dto

import (
	"time"
)

type CreateNotificationResponseDto struct {
	ID            int
	MessageStatus string     `json:"status"`
	Schedule      *time.Time `json:"scheduled_at,omitempty"`
}
