package event

import "ms_events/internal/api/v1/dto/event"

// FindEventsUseCase define a interface para o caso de uso de busca de eventos.
type FindEventsUseCase interface {
	Execute(input event.FindEventsInputDTO) (*event.FindEventsOutputDTO, error)
}
