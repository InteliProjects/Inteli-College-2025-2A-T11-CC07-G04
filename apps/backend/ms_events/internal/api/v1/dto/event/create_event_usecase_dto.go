package event

import (
	vo "ms_events/internal/domain/value-object"
)

type CreateEventUseCaseDto struct {
	Name             string           `json:"name" validate:"required"`
	Description      string           `json:"description" validate:"required"`
	Date             string           `json:"date" validate:"required"`
	IsPublicLocation bool             `json:"is_public_location"`
	Location         vo.EventLocation `json:"location" validate:"required"`
	Tags             []string         `json:"tags" validate:"required,min=1,dive,required"`
	ItsPublic        bool             `json:"its_public"`
	OrganizerID      string           `json:"organizer_id" validate:"required"`
}
