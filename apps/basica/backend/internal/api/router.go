package api

import (
	_ "boilerplate-api/api/v1/swagger"
	healthCheckHandler "boilerplate-api/internal/api/v1/handler/health_check"
	healthCheckUseCase "boilerplate-api/internal/usecase/health_check"

	userHandler "boilerplate-api/internal/api/v1/handler/user"
	createUserUseCase "boilerplate-api/internal/usecase/user"

	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
)

func RegisterRoutes(router *gin.Engine) {
	hcUseCase := healthCheckUseCase.NewHealthCheckUseCase()
	hcHandler := healthCheckHandler.NewHealthCheckHandler(hcUseCase)

	cuUseCase := createUserUseCase.NewCreateUserUseCase()
	cuHandler := userHandler.NewUserHandler(cuUseCase)

	router.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))

	v1 := router.Group("/v1")
	{
		v1.GET("/health-check", hcHandler.GetHealthCheck)
		v1.POST("/user", cuHandler.CreateUser)
		v1.GET("/user", cuHandler.GetAllUsers)
		v1.GET("/user/:id", cuHandler.GetUser)
		v1.PUT("/user/:id", cuHandler.UpdateUser)
		v1.DELETE("/user/:id", cuHandler.DeleteUser)
	}
}
