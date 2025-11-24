package event

import (
	"errors"
	_ "ms_events/internal/domain/value-object"
	vo "ms_events/internal/domain/value-object"
)

type CreateEventRepositoryDto struct {
	Name             string           `json:"name"`
	Description      string           `json:"description"`
	Date             string           `json:"date"`
	IsPublicLocation bool             `json:"is_public_location"`
	Location         vo.EventLocation `json:"location" swaggertype:"object" extensions:"x-go-type=ms_events/internal/domain/value-object.EventLocation"`
	Tags             []string         `json:"tags"`
	ItsPublic        bool             `json:"its_public"`
	OrganizerID      string           `json:"organizer_id"`
}

func NewCreateEventRepositoryDto(
	name string,
	description string,
	date string,
	isPublicLocation bool,
	location vo.EventLocation,
	tags []string,
	itsPublic bool,
	organizerID string,
	isPublicAttendees bool,
) (*CreateEventRepositoryDto, error) {

	if name == "" {
		return nil, errors.New("name cannot be empty")
	}

	if date == "" {
		return nil, errors.New("date cannot be empty")
	}

	if organizerID == "" {
		return nil, errors.New("organizerID cannot be empty")
	}

	if len(tags) == 0 {
		return nil, errors.New("tags cannot be empty")
	}

	return &CreateEventRepositoryDto{
		Name:             name,
		Description:      description,
		Date:             date,
		IsPublicLocation: isPublicLocation,
		Location:         location,
		Tags:             tags,
		ItsPublic:        itsPublic,
		OrganizerID:      organizerID,
	}, nil
}
