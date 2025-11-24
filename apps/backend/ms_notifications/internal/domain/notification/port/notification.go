package port

import (
	"context"
	"time"

	"ms-notifications/internal/domain/notification"
)

// /// Interface mock de mandar mensagem de email
type EmailProvider interface {
	// Deve ser idempotent para os ids
	SendEmail(ctx context.Context, n *notification.EmailNotification) (providerMsgID string, err error)
}

// /// Repositorio de agregados de notificação
type NotificationRepository interface {
	Save(ctx context.Context, n *notification.EmailNotification) error
	Update(ctx context.Context, n *notification.EmailNotification) error
	GetByID(ctx context.Context, id int) (*notification.EmailNotification, error)

	List(ctx context.Context, status []notification.Status, limit, offset int) ([]*notification.EmailNotification, error)

	ListDue(ctx context.Context, asOf time.Time, limit int) ([]*notification.EmailNotification, error)
}

// Opcional se formos usar Redis para ficar mais lightweight
type IdempotencyStore interface {
	// Retorna verdadeiro se for a primeira key se não volta como duplicado
	CheckAndSet(ctx context.Context, key string, ttl time.Duration) (bool, error)
}

type Clock interface{ Now() time.Time }
