package repository

import (
	e "ms_events/internal/domain/entity/event"
)

type EventRepository interface {
	FindByID(id string) (*e.Event, error)
	Create(event *e.Event) (string, error)
	Update(event *e.Event) error
	Delete(id string) error
	FindByOrganizerID(organizerID string) ([]*e.Event, error)
	FindByFilter(partitionKey *string, prefix *string) ([]*e.Event, error)
}
