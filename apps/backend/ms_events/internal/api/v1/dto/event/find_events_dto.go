package event

import "ms_events/internal/domain/entity/event"

// FindEventsInputDTO é o DTO de entrada para o caso de uso FindEvents.
// Atualmente, não possui campos, pois a busca é por todos os eventos.
// Pode ser estendido no futuro para incluir filtros.
type FindEventsInputDTO struct {
	// Nenhum filtro por enquanto
}

// FindEventsOutputDTO é o DTO de saída para o caso de uso FindEvents.
type FindEventsOutputDTO struct {
	Events []*event.Event `json:"events"`
}
