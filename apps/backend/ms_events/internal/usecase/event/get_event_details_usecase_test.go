package event_test

import (
	"errors"
	"testing"

	ent "ms_events/internal/domain/entity/event"
	vo "ms_events/internal/domain/value-object"
	usecase "ms_events/internal/usecase/event"
)

// mock do EventRepository
type mockEventRepository struct {
	eventToReturn *ent.Event
	errToReturn   error
}

func (m *mockEventRepository) FindByID(id string) (*ent.Event, error) {
	return m.eventToReturn, m.errToReturn
}
func (m *mockEventRepository) Create(event *ent.Event) (string, error) { return "", nil }
func (m *mockEventRepository) Update(event *ent.Event) error          { return nil }
func (m *mockEventRepository) Delete(id string) error                 { return nil }
func (m *mockEventRepository) FindByOrganizerID(organizerID string) ([]*ent.Event, error) {
	return nil, nil
}
func (m *mockEventRepository) FindByFilter(partitionKey *string, prefix *string) ([]*ent.Event, error) {
	return nil, nil
}

func TestGetEventDetailsUseCase_Execute_Success(t *testing.T) {
	date, _ := vo.NewIsoDate("2025-10-10T00:00:00Z")
	event := &ent.Event{
		ID:          "123",
		Name:        "Test Event",
		Description: "Description",
		Date:        *date,
		Tags:        []string{"tag1"},
		OrganizerID: "org1",
	}

	mockRepo := &mockEventRepository{eventToReturn: event}
	uc := usecase.GetEventDetailsUseCase{EventRepository: mockRepo}

	result, err := uc.Execute("123")
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}

	if result.ID != "123" {
		t.Errorf("expected ID %s, got %s", "123", result.ID)
	}
	if result.Name != "Test Event" {
		t.Errorf("expected Name %s, got %s", "Test Event", result.Name)
	}
}

func TestGetEventDetailsUseCase_Execute_RepositoryError(t *testing.T) {
	mockRepo := &mockEventRepository{errToReturn: errors.New("not found")}
	uc := usecase.GetEventDetailsUseCase{EventRepository: mockRepo}

	result, err := uc.Execute("invalid-id")
	if err == nil {
		t.Fatal("expected error, got nil")
	}
	if result != nil {
		t.Errorf("expected nil result, got %+v", result)
	}
}
