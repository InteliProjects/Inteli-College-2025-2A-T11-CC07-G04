package event

import (
	"errors"
	"testing"

	dto "ms_events/internal/api/v1/dto/event"
	ent "ms_events/internal/domain/entity/event"
	vo "ms_events/internal/domain/value-object"
)

// mock para EventRepository
type mockEventRepository struct {
	createFunc func(event *ent.Event) (string, error)
}

func (m *mockEventRepository) Create(event *ent.Event) (string, error) {
	return m.createFunc(event)
}

// Os outros métodos da interface não são usados no usecase, 
// mas precisamos declarar para satisfazer a interface
func (m *mockEventRepository) FindByID(id string) (*ent.Event, error) { return nil, nil }
func (m *mockEventRepository) Update(event *ent.Event) error          { return nil }
func (m *mockEventRepository) Delete(id string) error                 { return nil }
func (m *mockEventRepository) FindByOrganizerID(organizerID string) ([]*ent.Event, error) {
	return nil, nil
}
func (m *mockEventRepository) FindByFilter(partitionKey *string, prefix *string) ([]*ent.Event, error) {
	return nil, nil
}

func TestExecute_Success(t *testing.T) {
	mockRepo := &mockEventRepository{
		createFunc: func(event *ent.Event) (string, error) {
			if event.Name != "Go Meetup" {
				t.Errorf("expected event name 'Go Meetup', got %s", event.Name)
			}
			return "event-123", nil
		},
	}

	uc := &CreateEventUseCase{EventRepository: mockRepo}
	eventDto := &dto.CreateEventRepositoryDto{
		Name:        "Go Meetup",
		Description: "Community meetup",
		Date: "2025-10-10T00:00:00Z",
		Location:    vo.EventLocation{City: "São Paulo", Country: "BR"},
		Tags:        []string{"golang", "meetup"},
		ItsPublic:   true,
		OrganizerID: "org-1",
	}

	result, err := uc.Execute(eventDto)
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}
	if result != "event-123" {
		t.Errorf("expected 'event-123', got %s", result)
	}
}

func TestExecute_InvalidDate(t *testing.T) {
	mockRepo := &mockEventRepository{}

	uc := &CreateEventUseCase{EventRepository: mockRepo}
	eventDto := &dto.CreateEventRepositoryDto{
		Name:        "Go Meetup",
		Description: "Community meetup",
		Date:        "invalid-date",
		Location:    vo.EventLocation{City: "São Paulo", Country: "BR"},
		Tags:        []string{"golang"},
		ItsPublic:   true,
		OrganizerID: "org-1",
	}

	_, err := uc.Execute(eventDto)
	if err == nil {
		t.Fatalf("expected error for invalid date, got nil")
	}
}

func TestExecute_RepositoryError(t *testing.T) {
	mockRepo := &mockEventRepository{
		createFunc: func(event *ent.Event) (string, error) {
			return "", errors.New("db error")
		},
	}

	uc := &CreateEventUseCase{EventRepository: mockRepo}
	eventDto := &dto.CreateEventRepositoryDto{
		Name:        "Go Meetup",
		Description: "Community meetup",
		Date: "2025-10-10T00:00:00Z",
		Location:    vo.EventLocation{City: "São Paulo", Country: "BR"},
		Tags:        []string{"golang"},
		ItsPublic:   true,
		OrganizerID: "org-1",
	}

	_, err := uc.Execute(eventDto)
	if err == nil {
		t.Fatalf("expected db error, got nil")
	}
}
