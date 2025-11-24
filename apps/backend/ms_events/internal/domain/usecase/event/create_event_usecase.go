package event

import (
	dto "ms_events/internal/api/v1/dto/event"
)

type CreateEventUseCase interface {
	Execute(eventDto *dto.CreateEventRepositoryDto) (string, error)
}
