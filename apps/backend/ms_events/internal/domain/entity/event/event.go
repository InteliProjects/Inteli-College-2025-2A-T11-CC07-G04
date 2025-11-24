package event

import (
	"errors"
	vo "ms_events/internal/domain/value-object"
)

type Event struct {
	ID               string           `json:"id"`
	Name             string           `json:"name"`
	Description      string           `json:"description"`
	Date             vo.IsoDate       `json:"date"`
	IsPublicLocation bool             `json:"is_public_location"`
	Location         vo.EventLocation `json:"location"`
	Tags             []string         `json:"tags"`
	CreatedAt        vo.IsoDate       `json:"created_at"`
	UpdatedAt        vo.IsoDate       `json:"updated_at"`
	ItsPublic        bool             `json:"its_public"`
	OrganizerID      string           `json:"organizer_id"`
	Status           string           `json:"status"`
}

func NewEvent(
	id,
	name,
	description string,
	date vo.IsoDate,
	isPublicLocation bool,
	location vo.EventLocation,
	tags []string,
	createdAt,
	updatedAt vo.IsoDate,
	itsPublic bool,
	organizerID string) (*Event, error) {

	if name == "" {
		return nil, errors.New("name cannot be empty")
	}
	if organizerID == "" {
		return nil, errors.New("organizerID cannot be empty")
	}
	if len(tags) == 0 {
		return nil, errors.New("tags cannot be empty")
	}

	return &Event{
		ID:               id,
		Name:             name,
		Description:      description,
		Date:             date,
		IsPublicLocation: isPublicLocation,
		Location:         location,
		Tags:             tags,
		CreatedAt:        createdAt,
		UpdatedAt:        updatedAt,
		ItsPublic:        itsPublic,
		OrganizerID:      organizerID,
	}, nil
}
