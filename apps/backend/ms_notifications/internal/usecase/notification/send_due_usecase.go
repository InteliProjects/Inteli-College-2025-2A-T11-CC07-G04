package notification

import (
	"context"
	"fmt"

	"ms-notifications/internal/domain/notification/port"
)

type SendDueNotifications struct {
	Repo     port.NotificationRepository
	Provider port.EmailProvider
	Clock    port.Clock

	BatchLimit int
}

func NewSendDueNotifications(repo port.NotificationRepository, provider port.EmailProvider, clock port.Clock) *SendDueNotifications {
	return &SendDueNotifications{
		Repo:     repo,
		Provider: provider,
		Clock:    clock,
	}
}

func (uc *SendDueNotifications) Execute(ctx context.Context) (int, error) {
	if uc.Repo == nil || uc.Provider == nil || uc.Clock == nil {
		return 0, fmt.Errorf("enviar notificações: dependências ausentes")
	}

	if uc.BatchLimit <= 0 {
		uc.BatchLimit = 100
	}

	now := uc.Clock.Now().UTC()

	due, err := uc.Repo.ListDue(ctx, now, uc.BatchLimit)

	if err != nil {
		return 0, fmt.Errorf("listar notificações vencidas: %w", err)
	}

	sent := 0

	for _, n := range due {
		msgID, err := uc.Provider.SendEmail(ctx, n)
		if err != nil {
			return 0, fmt.Errorf("enviar notificação %d: %w", n.ID, err)
		}
		n.MarkSent(msgID, now)
		if err := uc.Repo.Update(ctx, n); err != nil {
			return sent, fmt.Errorf("atualizar notificação %d: %w", n.ID, err)
		}
		sent++
	}

	return sent, nil
}
