package valueobject

// EventLocation representa a localização de um evento
// @Description Estrutura que representa a localização de um evento
// @name EventLocation
// @Description Detalhes da localização do evento
type EventLocation struct {
	Latitude   float64 `json:"latitude" example:"-23.5505"`
	Longitude  float64 `json:"longitude" example:"-46.6333"`
	Address    string  `json:"address" example:"Av. Paulista, 1000"`
	City       string  `json:"city" example:"São Paulo"`
	State      string  `json:"state" example:"SP"`
	Country    string  `json:"country" example:"Brasil"`
	PostalCode string  `json:"postal_code" example:"01310-100"`
	Note       string  `json:"note" example:"Próximo ao metrô"`
	Number     string  `json:"number" example:"1000"`
	Complement string  `json:"complement" example:"Apto 101"`
}
