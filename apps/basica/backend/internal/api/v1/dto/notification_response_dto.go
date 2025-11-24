package dto

import (
	"time"
)

type NotificationResponseDto struct {
	ID                int        `json:"id"`
	Subject           string     `json:"subject"`
	Text              string     `json:"text"`
	TO                []string   `json:"to"`
	CC                []string   `json:"cc,omitempty"`
	BCC               []string   `json:"bcc,omitempty"`
	ScheduledAt       *time.Time `json:"scheduled_at,omitempty"`
	SentAt            *time.Time `json:"sent_at,omitempty"`
	ProviderMessageID *string    `json:"provider_message_id,omitempty"`
	MessageStatus     string     `json:"message_status"`
	Error             *string    `json:"error,omitempty"`
	CreatedAt         time.Time  `json:"created_at"`
	UpdatedAt         time.Time  `json:"updated_at"`
}
