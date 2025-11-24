package event

import (
	ent "ms_events/internal/domain/entity/event"
)

type GetEventDetailsUseCase interface {
	Execute(eventId string) (*ent.Event, error)
}
