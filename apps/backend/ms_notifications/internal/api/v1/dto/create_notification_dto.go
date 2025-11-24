package dto

import (
	"time"

	"ms-notifications/internal/domain/notification"
)

type CreateNotificationDto struct {
	Subject string
	Text    string
	TO      []notification.EmailAddress
	CC      []notification.EmailAddress
	BCC     []notification.EmailAddress
	SendAt  *time.Time
}
