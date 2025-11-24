package main

import (
	"fmt"
	_ "ms_events/api/v1/swagger"
	"ms_events/internal/api"
	"ms_events/internal/api/middleware"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

// @title           PulseStage Events Microservice API
// @version         1.0
// @description     This API provides endpoints for managing events in the PulseStage application.
// @termsOfService  http://swagger.io/terms/

// @contact.name   API Support
// @contact.url    http://www.swagger.io/support
// @contact.email  support@swagger.io

// @license.name  Apache 2.0
// @license.url   http://www.apache.org/licenses/LICENSE-2.0.html
// @host      localhost:8082

// @BasePath  /
func main() {
	router := gin.Default()

	router.Use(middleware.ErrorHandler())

	// Configuração liberando tudo
	router.Use(cors.New(cors.Config{
		AllowAllOrigins:  true, // Permite qualquer origem
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	api.RegisterRoutes(router)

	host := "0.0.0.0"
	port := 8082
	addr := fmt.Sprintf("%s:%d", host, port)

	fmt.Printf("Servidor rodando em http://%s\n", addr)
	if err := router.Run(addr); err != nil {
		panic(err)
	}
}
