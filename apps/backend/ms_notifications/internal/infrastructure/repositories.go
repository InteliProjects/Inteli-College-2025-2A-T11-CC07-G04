package infrastructure

import (
	"context"
	"fmt"
	"sync"
	"time"

	"ms-notifications/internal/domain/notification"
)

// InMemoryNotificationRepository implementação em memória para testes
type InMemoryNotificationRepository struct {
	mu            sync.RWMutex
	notifications map[int]*notification.EmailNotification
	nextID        int
}

func NewInMemoryNotificationRepository() *InMemoryNotificationRepository {
	return &InMemoryNotificationRepository{
		notifications: make(map[int]*notification.EmailNotification),
		nextID:        1,
	}
}

func (r *InMemoryNotificationRepository) Save(ctx context.Context, n *notification.EmailNotification) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	if n.ID == 0 {
		n.ID = r.nextID
		r.nextID++
	}

	// Criar uma cópia para evitar problemas de concorrência
	saved := *n
	r.notifications[n.ID] = &saved

	return nil
}

func (r *InMemoryNotificationRepository) Update(ctx context.Context, n *notification.EmailNotification) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	if _, exists := r.notifications[n.ID]; !exists {
		return fmt.Errorf("notification with ID %d not found", n.ID)
	}

	// Criar uma cópia para evitar problemas de concorrência
	updated := *n
	r.notifications[n.ID] = &updated

	return nil
}

func (r *InMemoryNotificationRepository) GetByID(ctx context.Context, id int) (*notification.EmailNotification, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()

	n, exists := r.notifications[id]
	if !exists {
		return nil, fmt.Errorf("notification with ID %d not found", id)
	}

	// Retornar uma cópia para evitar problemas de concorrência
	result := *n
	return &result, nil
}

func (r *InMemoryNotificationRepository) List(ctx context.Context, status []notification.Status, limit, offset int) ([]*notification.EmailNotification, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()

	var result []*notification.EmailNotification
	current := 0

	for _, n := range r.notifications {
		// Filtrar por status se especificado
		if len(status) > 0 {
			found := false
			for _, s := range status {
				if n.MessageStatus == s {
					found = true
					break
				}
			}
			if !found {
				continue
			}
		}

		// Aplicar offset
		if current < offset {
			current++
			continue
		}

		// Aplicar limit
		if limit > 0 && len(result) >= limit {
			break
		}

		// Criar uma cópia para evitar problemas de concorrência
		copy := *n
		result = append(result, &copy)
		current++
	}

	return result, nil
}

func (r *InMemoryNotificationRepository) ListDue(ctx context.Context, asOf time.Time, limit int) ([]*notification.EmailNotification, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()

	var result []*notification.EmailNotification

	for _, n := range r.notifications {
		// Verificar se está pendente e é hora de enviar
		if n.MessageStatus != notification.StatusPending {
			continue
		}

		// Se não tem horário agendado ou se chegou a hora
		if n.ScheduledAt == nil || n.ScheduledAt.Before(asOf) || n.ScheduledAt.Equal(asOf) {
			// Aplicar limit
			if limit > 0 && len(result) >= limit {
				break
			}

			// Criar uma cópia para evitar problemas de concorrência
			copy := *n
			result = append(result, &copy)
		}
	}

	return result, nil
}

// MockEmailProvider implementação mock para testes
type MockEmailProvider struct{}

func NewMockEmailProvider() *MockEmailProvider {
	return &MockEmailProvider{}
}

func (p *MockEmailProvider) SendEmail(ctx context.Context, n *notification.EmailNotification) (string, error) {
	// Simular envio de email
	return fmt.Sprintf("mock-msg-id-%d", n.ID), nil
}

// SimpleClock implementação simples do clock
type SimpleClock struct{}

func NewSimpleClock() *SimpleClock {
	return &SimpleClock{}
}

func (c *SimpleClock) Now() time.Time {
	return time.Now()
}

// InMemoryIdempotencyStore implementação em memória para idempotência
type InMemoryIdempotencyStore struct {
	mu    sync.RWMutex
	store map[string]time.Time
}

func NewInMemoryIdempotencyStore() *InMemoryIdempotencyStore {
	return &InMemoryIdempotencyStore{
		store: make(map[string]time.Time),
	}
}

func (s *InMemoryIdempotencyStore) CheckAndSet(ctx context.Context, key string, ttl time.Duration) (bool, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	now := time.Now()

	// Limpar entradas expiradas
	for k, expiry := range s.store {
		if now.After(expiry) {
			delete(s.store, k)
		}
	}

	// Verificar se a chave já existe e não expirou
	if expiry, exists := s.store[key]; exists && now.Before(expiry) {
		return false, nil // Duplicada
	}

	// Definir nova entrada
	s.store[key] = now.Add(ttl)
	return true, nil
}
