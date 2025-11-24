package notification

import (
	"context"
	"fmt"

	"boilerplate-api/internal/domain/notification"
	"boilerplate-api/internal/domain/notification/port"
)

type GetNotification struct {
	Repo port.NotificationRepository
}

func (uc *GetNotification) Execute(ctx context.Context, id int) (*notification.EmailNotification, error) {
	if uc.Repo == nil {
		return nil, fmt.Errorf("get: faltando dependências")
	}
	return uc.Repo.GetByID(ctx, id)
}

type ListNotifications struct {
	Repo port.NotificationRepository
}

type ListQuery struct {
	MessageStatus []notification.Status
	Limit         int
	Offset        int
}

func (uc *ListNotifications) Execute(ctx context.Context, q ListQuery) ([]*notification.EmailNotification, error) {
	if uc.Repo == nil {
		return nil, fmt.Errorf("list: faltando dependências")
	}
	return uc.Repo.List(ctx, q.MessageStatus, q.Limit, q.Offset)
}
