package notification

import (
	"context"
	"fmt"
	"ms-notifications/internal/domain/notification"
	"ms-notifications/internal/domain/notification/port"
	"time"
)

type CreateNotification struct {
	Repo  port.NotificationRepository
	Idem  port.IdempotencyStore
	Clock port.Clock
}

type CreateNotificationCmd struct {
	Subject        string
	Text           string
	TO             []notification.EmailAddress
	CC             []notification.EmailAddress
	BCC            []notification.EmailAddress
	SendAt         *time.Time
	IdempotencyKey string
}

func NewCreateNotification(repo port.NotificationRepository, clock port.Clock, idem port.IdempotencyStore) *CreateNotification {
	return &CreateNotification{
		Repo:  repo,
		Clock: clock,
		Idem:  idem,
	}
}

func (uc *CreateNotification) Execute(ctx context.Context, cmd CreateNotificationCmd) (int, error) {
	if uc.Repo == nil || uc.Clock == nil {
		return 0, fmt.Errorf("criar notificação: dependências ausentes")
	}

	// idempotency (opcional aqui)
	if uc.Idem != nil && cmd.IdempotencyKey != "" {
		ok, err := uc.Idem.CheckAndSet(ctx, cmd.IdempotencyKey, 24*time.Hour)
		if err != nil {
			return 0, fmt.Errorf("cheque de idempotency falhou: %w", err)
		}
		if !ok {
			return 0, fmt.Errorf("duplicar solicitação")
		}
	}

	n, err := notification.NewEmailNotification(
		cmd.Subject, cmd.Text, cmd.TO, cmd.CC, cmd.BCC, cmd.SendAt,
	)
	if err != nil {
		return 0, err
	}
	if err := uc.Repo.Save(ctx, n); err != nil {
		return 0, fmt.Errorf("persistir notificação: %w", err)
	}
	return n.ID, nil
}
