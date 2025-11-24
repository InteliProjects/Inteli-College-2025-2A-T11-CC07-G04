package event

import (
	ent "ms_events/internal/domain/entity/event"
	Irep "ms_events/internal/domain/repository"
	I "ms_events/internal/domain/usecase/event"
)

type GetEventDetailsUseCase struct {
	EventRepository Irep.EventRepository
}

var _ I.GetEventDetailsUseCase = (*GetEventDetailsUseCase)(nil)

func (uc *GetEventDetailsUseCase) Execute(eventId string) (*ent.Event, error) {

	eventDetails, err := uc.EventRepository.FindByID(eventId)

	return eventDetails, err
}
