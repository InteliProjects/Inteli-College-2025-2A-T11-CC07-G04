package api

import (
	_ "ms-notifications/api/v1/swagger"
	"ms-notifications/internal/api/middleware"
	healthCheckHandler "ms-notifications/internal/api/v1/handler/health_check"
	notificationHandler "ms-notifications/internal/api/v1/handler/notification"
	notification_port "ms-notifications/internal/domain/notification/port"
	"ms-notifications/internal/infrastructure"
	healthCheckUseCase "ms-notifications/internal/usecase/health_check"
	notificationUseCase "ms-notifications/internal/usecase/notification"

	emailUseCase "ms-notifications/internal/usecase/email"

	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"

	"ms-notifications/internal/infrastructure/smtp"
)

var (
	repo        notification_port.NotificationRepository = infrastructure.NewInMemoryNotificationRepository()
	clock       notification_port.Clock                  = infrastructure.NewSimpleClock()
	idempotency notification_port.IdempotencyStore       = infrastructure.NewInMemoryIdempotencyStore()
)

func RegisterRoutes(router *gin.Engine) {
	router.Use(middleware.CorsMiddleware())
	hcUseCase := healthCheckUseCase.NewHealthCheckUseCase()
	hcHandler := healthCheckHandler.NewHealthCheckHandler(hcUseCase)

	// Criar dependências
	repo := infrastructure.NewInMemoryNotificationRepository()
	clock := infrastructure.NewSimpleClock()
	idempotency := infrastructure.NewInMemoryIdempotencyStore()

	config := smtp.FromEnv()
	provider, _ := smtp.NewSMTPClient(config)

	// Criar usecases com dependências
	createNotificationUseCase := notificationUseCase.NewCreateNotification(repo, clock, idempotency)
	listNotificationUseCase := notificationUseCase.NewListNotifications(repo)
	getNotificationUseCase := notificationUseCase.NewGetNotification(repo)
	sendEmailUseCase := emailUseCase.NewSendEmailUsecase(repo, provider, idempotency, clock, emailUseCase.SendEmailConfig{})

	nHandler := notificationHandler.NewNotificationHandler(
		createNotificationUseCase,
		listNotificationUseCase,
		getNotificationUseCase,
		sendEmailUseCase,
	)

	v1 := router.Group("/v1")
	{
		v1.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))
		v1.GET("/health-check", hcHandler.GetHealthCheck)
		v1.POST("/notification", nHandler.CreateNotification)
		v1.GET("/notification", nHandler.ListNotifications)
		v1.GET("/notification/:id", nHandler.GetNotification)
		v1.POST("notification/:id/send", nHandler.SendNotificationById)
	}
}
