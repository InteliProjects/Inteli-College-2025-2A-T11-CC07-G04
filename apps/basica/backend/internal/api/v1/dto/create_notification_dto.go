package dto

import (
	"time"

	"boilerplate-api/internal/domain/notification"
)

type CreateNotificationDto struct {
	Subject string
	Text    string
	TO      []notification.EmailAddress
	CC      []notification.EmailAddress
	BCC     []notification.EmailAddress
	SendAt  *time.Time
}
