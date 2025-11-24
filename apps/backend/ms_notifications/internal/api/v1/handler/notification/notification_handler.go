package notification

import (
	"net/http"
	"strconv"
	"time"

	"ms-notifications/internal/domain/notification"
	emailUseCase "ms-notifications/internal/usecase/email"
	notificationUseCase "ms-notifications/internal/usecase/notification"

	"github.com/gin-gonic/gin"
)

type NotificationHandler struct {
	createUseCase *notificationUseCase.CreateNotification
	listUseCase   *notificationUseCase.ListNotifications
	getUseCase    *notificationUseCase.GetNotification
	emailUseCase  *emailUseCase.SendEmailUsecase
}

func NewNotificationHandler(
	createUseCase *notificationUseCase.CreateNotification,
	listUseCase *notificationUseCase.ListNotifications,
	getUseCase *notificationUseCase.GetNotification,
	emailUseCase *emailUseCase.SendEmailUsecase,
) *NotificationHandler {
	return &NotificationHandler{
		createUseCase: createUseCase,
		listUseCase:   listUseCase,
		getUseCase:    getUseCase,
		emailUseCase:  emailUseCase,
	}
}

type CreateNotificationRequest struct {
	Subject        string   `json:"subject" binding:"required" example:"Confirmação de Pedido #12345"`
	Text           string   `json:"text" binding:"required" example:"Olá João, seu pedido foi confirmado e será entregue em 2 dias úteis."`
	TO             []string `json:"to" binding:"required" example:"joao.silva@email.com,cliente@empresa.com"`
	CC             []string `json:"cc" example:"vendas@empresa.com"`
	BCC            []string `json:"bcc" example:"auditoria@empresa.com"`
	SendAt         *string  `json:"send_at" example:"2025-08-29T10:30:00Z"`
	IdempotencyKey string   `json:"idempotency_key" example:"order-12345-confirmation"`
}

type CreateNotificationResponse struct {
	ID int `json:"id" example:"42"`
}

// CreateNotification godoc
// @Summary Criar nova notificação por email
// @Description Cria uma nova notificação de email que pode ser enviada imediatamente ou agendada para envio posterior
// @Tags Notifications
// @Accept json
// @Produce json
// @Param notification body CreateNotificationRequest true "Dados da notificação"
// @Success 201 {object} CreateNotificationResponse "Notificação criada com sucesso"
// @Failure 400 {object} map[string]string "Dados inválidos fornecidos"
// @Failure 500 {object} map[string]string "Erro interno do servidor"
// @Router /v1/notification [post]
func (h *NotificationHandler) CreateNotification(c *gin.Context) {
	var req CreateNotificationRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Parse email addresses
	to, err := notification.ParseEmailAddresses(req.TO)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid TO email addresses: " + err.Error()})
		return
	}

	cc, err := notification.ParseEmailAddresses(req.CC)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid CC email addresses: " + err.Error()})
		return
	}

	bcc, err := notification.ParseEmailAddresses(req.BCC)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid BCC email addresses: " + err.Error()})
		return
	}

	// Parse send_at time if provided
	var sendAt *time.Time
	if req.SendAt != nil && *req.SendAt != "" {
		t, err := time.Parse(time.RFC3339, *req.SendAt)
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid send_at format, use RFC3339"})
			return
		}
		sendAt = &t
	}

	cmd := notificationUseCase.CreateNotificationCmd{
		Subject:        req.Subject,
		Text:           req.Text,
		TO:             to,
		CC:             cc,
		BCC:            bcc,
		SendAt:         sendAt,
		IdempotencyKey: req.IdempotencyKey,
	}

	id, err := h.createUseCase.Execute(c.Request.Context(), cmd)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, CreateNotificationResponse{ID: id})
}

// GetNotification godoc
// @Summary Buscar notificação por ID
// @Description Retorna os dados completos de uma notificação específica pelo seu ID
// @Tags Notifications
// @Produce json
// @Param id path int true "ID da notificação" example(42)
// @Success 200 {object} notification.EmailNotification "Dados da notificação encontrada"
// @Failure 400 {object} map[string]string "ID inválido fornecido"
// @Failure 404 {object} map[string]string "Notificação não encontrada"
// @Failure 500 {object} map[string]string "Erro interno do servidor"
// @Router /v1/notification/{id} [get]
func (h *NotificationHandler) GetNotification(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid notification ID"})
		return
	}

	notification, err := h.getUseCase.Execute(c.Request.Context(), id)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "notification not found"})
		return
	}

	c.JSON(http.StatusOK, notification)
}

type ListNotificationsQuery struct {
	Status []string `form:"status" example:"PENDING,SENT" enums:"PENDING,SENT,FAILED"`
	Limit  int      `form:"limit" example:"10"`
	Offset int      `form:"offset" example:"0"`
}

// ListNotifications godoc
// @Summary Listar notificações
// @Description Retorna uma lista paginada de notificações com filtros opcionais por status
// @Tags Notifications
// @Produce json
// @Param status query []string false "Filtrar por status da notificação" Enums(PENDING,SENT,FAILED) example(PENDING,SENT)
// @Param limit query int false "Número máximo de resultados por página" example(10)
// @Param offset query int false "Número de registros a pular (paginação)" example(0)
// @Success 200 {array} notification.EmailNotification "Lista de notificações encontradas"
// @Failure 400 {object} map[string]string "Parâmetros de consulta inválidos"
// @Failure 500 {object} map[string]string "Erro interno do servidor"
// @Router /v1/notification [get]
func (h *NotificationHandler) ListNotifications(c *gin.Context) {
	var query ListNotificationsQuery
	if err := c.ShouldBindQuery(&query); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Convert string status to notification.Status
	var statuses []notification.Status
	for _, s := range query.Status {
		statuses = append(statuses, notification.Status(s))
	}

	// Set default values
	if query.Limit == 0 {
		query.Limit = 10
	}

	listQuery := notificationUseCase.ListQuery{
		MessageStatus: statuses,
		Limit:         query.Limit,
		Offset:        query.Offset,
	}

	notifications, err := h.listUseCase.Execute(c.Request.Context(), listQuery)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, notifications)
}

func (h *NotificationHandler) SendNotificationById(c *gin.Context) {

	idStr := c.Param("id")

	id, err := strconv.Atoi(idStr)

	if err != nil || id <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid_id: id must be a positive integer"})
		return
	}

	n, err := h.getUseCase.Execute(c.Request.Context(), id)

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "not_found"})
		return
	}

	go func() { _ = h.emailUseCase.Send(c.Request.Context(), n) }() // mandar email de forma asincrona sem considerar resultado

	c.JSON(http.StatusAccepted, gin.H{
		"id":     n.ID,
		"status": n.MessageStatus, // devolver um 202 e status pending
	})
}
