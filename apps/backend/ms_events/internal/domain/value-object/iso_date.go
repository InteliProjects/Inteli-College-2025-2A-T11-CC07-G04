package valueobject

import (
	"fmt"
	"time"
)

type IsoDate struct {
	Date string `json:"date"`
}

func NewIsoDate(date string) (*IsoDate, error) {
	_, err := time.Parse(time.RFC3339, date)
	if err != nil {
		return nil, fmt.Errorf("date must be in ISO 8601 format: %w", err)
	}

	return &IsoDate{Date: date}, nil
}

func BrDateToIsoDate(brDate string) (*IsoDate, error) {
	parsedDate, err := time.Parse("02/01/2006", brDate)
	if err != nil {
		return nil, fmt.Errorf("invalid Brazilian date format: %w", err)
	}

	isoDate := parsedDate.Format(time.RFC3339)
	return &IsoDate{Date: isoDate}, nil
}

func (isoDate IsoDate) IsoDateToBrDate() (string, error) {
	parsedDate, err := time.Parse(time.RFC3339, isoDate.Date)
	if err != nil {
		return "", fmt.Errorf("invalid ISO 8601 date format: %w", err)
	}

	brDate := parsedDate.Format("02/01/2006")
	return brDate, nil
}
