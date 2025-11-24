package event

import (
	"ms_events/internal/api/v1/dto/event"
	"ms_events/internal/domain/repository"
)

// FindEventsUseCase é o caso de uso para buscar todos os eventos.
type FindEventsUseCase struct {
	EventRepository repository.EventRepository
}

// NewFindEventsUseCase cria uma nova instância de FindEventsUseCase.
func NewFindEventsUseCase(eventRepository repository.EventRepository) *FindEventsUseCase {
	return &FindEventsUseCase{
		EventRepository: eventRepository,
	}
}

// Execute executa o caso de uso para buscar todos os eventos.
func (uc *FindEventsUseCase) Execute(input event.FindEventsInputDTO) (*event.FindEventsOutputDTO, error) {
	events, err := uc.EventRepository.FindByFilter(nil, nil)
	if err != nil {
		return nil, err
	}

	outputDTO := &event.FindEventsOutputDTO{
		Events: events,
	}

	return outputDTO, nil
}
