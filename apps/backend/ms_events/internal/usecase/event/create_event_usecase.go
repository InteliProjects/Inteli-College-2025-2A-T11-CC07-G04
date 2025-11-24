package event

import (
	dto "ms_events/internal/api/v1/dto/event"
	ent "ms_events/internal/domain/entity/event"
	Irep "ms_events/internal/domain/repository"
	I "ms_events/internal/domain/usecase/event"
	vo "ms_events/internal/domain/value-object"
)

type CreateEventUseCase struct {
	EventRepository Irep.EventRepository
}

var _ I.CreateEventUseCase = (*CreateEventUseCase)(nil)

func (uc *CreateEventUseCase) Execute(eventDto *dto.CreateEventRepositoryDto) (string, error) {

	eventDate, err := vo.NewIsoDate(eventDto.Date)
	if err != nil {
		return "", err
	}

	event := ent.Event{
		Name:             eventDto.Name,
		Description:      eventDto.Description,
		Date:             *eventDate,
		IsPublicLocation: eventDto.IsPublicLocation,
		Location:         eventDto.Location,
		Tags:             eventDto.Tags,
		ItsPublic:        eventDto.ItsPublic,
		OrganizerID:      eventDto.OrganizerID,
	}

	createdEvent, err := uc.EventRepository.Create(&event)
	if err != nil {
		return "", err
	}

	return createdEvent, nil
}
