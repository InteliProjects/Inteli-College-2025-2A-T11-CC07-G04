package api

import (
	_ "ms_events/api/v1/swagger"
	"ms_events/internal/api/middleware"
	"ms_events/internal/api/v1/handler/event"
	healthCheckHandler "ms_events/internal/api/v1/handler/health_check"
	healthCheckUseCase "ms_events/internal/usecase/health_check"

	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
)

func RegisterRoutes(router *gin.Engine) {
	router.Use(middleware.CorsMiddleware())
	hcUseCase := healthCheckUseCase.NewHealthCheckUseCase()
	hcHandler := healthCheckHandler.NewHealthCheckHandler(hcUseCase)

	eventHandler := event.NewEventHandler()

	v1 := router.Group("/v1")
	{
		v1.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))
		v1.GET("/health-check", hcHandler.GetHealthCheck)
		v1.POST("/event", eventHandler.CreateEvent)
		v1.GET("/event/:eventId", eventHandler.GetEventDetails)
		v1.GET("/event", eventHandler.FindEvents)
	}
}
