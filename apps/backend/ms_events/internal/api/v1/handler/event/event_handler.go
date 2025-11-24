package event

import (
	"ms_events/internal/api/middleware"
	"ms_events/internal/api/v1/dto/event"
	IEvent "ms_events/internal/domain/usecase/event"
	"ms_events/internal/infra/db"
	dynamoRepository "ms_events/internal/infra/repository/event"
	useCases "ms_events/internal/usecase/event"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type EventHandler struct {
	CreateEventUseCase     IEvent.CreateEventUseCase
	GetEventDetailsUseCase IEvent.GetEventDetailsUseCase
	FindEventsUseCase      IEvent.FindEventsUseCase
}

var validate = validator.New()

func NewEventHandler() *EventHandler {
	createEventUC := useCases.CreateEventUseCase{
		EventRepository: &dynamoRepository.DynamoDBEventRepository{
			Client: db.GetDynamoDBClient(),
		},
	}

	getEventUC := useCases.GetEventDetailsUseCase{
		EventRepository: &dynamoRepository.DynamoDBEventRepository{
			Client: db.GetDynamoDBClient(),
		},
	}

	findEventsUC := useCases.FindEventsUseCase{
		EventRepository: &dynamoRepository.DynamoDBEventRepository{
			Client: db.GetDynamoDBClient(),
		},
	}

	return &EventHandler{CreateEventUseCase: &createEventUC, GetEventDetailsUseCase: &getEventUC, FindEventsUseCase: &findEventsUC}
}

// CreateEvent godoc
// @Summary      Cria um novo evento
// @Description  Cria um novo evento com os dados fornecidos
// @Tags         event
// @Accept       json
// @Produce      json
// @Param        requestBody  body  event.CreateEventRepositoryDto  true  "Dados do evento"
// @Success      201  {object}  map[string]string  "ID do evento criado"
// @Failure      400  {object}  middleware.CustomError  "Erro de validação ou requisição"
// @Failure      500  {object}  middleware.CustomError  "Erro interno do servidor"
// @Router       /v1/event [post]
func (e *EventHandler) CreateEvent(c *gin.Context) {
	var requestBody event.CreateEventRepositoryDto
	if err := c.ShouldBindJSON(&requestBody); err != nil {
		c.Error(middleware.NewCustomError("ERR_CODE", err.Error(), []string{"Error on binding JSON"}))
		return
	}

	if err := validate.Struct(requestBody); err != nil {
		c.Error(middleware.NewCustomError("ERR_CODE", err.Error(), []string{"Validation error"}))
		return
	}

	status, err := e.CreateEventUseCase.Execute(&requestBody)
	if err != nil {
		c.Error(middleware.NewCustomError("ERR_CODE", err.Error(), []string{"Error on executing use case"}))
		return
	}
	c.IndentedJSON(http.StatusCreated, gin.H{"event_id": status})
}

// GetEventDetails godoc
// @Summary      Busca detalhes de um evento
// @Description  Retorna os detalhes de um evento pelo seu ID
// @Tags         event
// @Produce      json
// @Param        eventId  path  string  true  "ID do evento"
// @Success      200  {object}  map[string]interface{}  "Detalhes do evento"
// @Failure      400  {object}  middleware.CustomError  "Erro de requisição"
// @Failure      500  {object}  middleware.CustomError  "Erro interno do servidor"
// @Router       /v1/event/{eventId} [get]
func (e *EventHandler) GetEventDetails(c *gin.Context) {
	eventId := c.Param("eventId")

	eventDetails, err := e.GetEventDetailsUseCase.Execute(eventId)
	if err != nil {
		c.Error(middleware.NewCustomError("ERR_CODE", err.Error(), []string{"Error on executing use case"}))
		return
	}

	c.IndentedJSON(http.StatusCreated, gin.H{"event": eventDetails})
}

// FindEvents godoc
// @Summary      Lista eventos
// @Description  Retorna uma lista de eventos cadastrados
// @Tags         event
// @Produce      json
// @Success      200  {array}  map[string]interface{}  "Lista de eventos"
// @Failure      500  {object}  middleware.CustomError  "Erro interno do servidor"
// @Router       /v1/event [get]
func (e *EventHandler) FindEvents(c *gin.Context) {
	output, err := e.FindEventsUseCase.Execute(event.FindEventsInputDTO{})
	if err != nil {
		c.Error(middleware.NewCustomError("ERR_CODE", err.Error(), []string{"Error on executing use case"}))
		return
	}

	c.IndentedJSON(http.StatusOK, output)
}
