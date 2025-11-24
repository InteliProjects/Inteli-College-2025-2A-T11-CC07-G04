package main

import (
	_ "boilerplate-api/api/v1/swagger"
	"boilerplate-api/internal/api"
	"fmt"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

// @title           Boilerplate API
// @version         1.0
// @description     This is a sample server for a boilerplate API.
// @termsOfService  http://swagger.io/terms/

// @contact.name   API Support
// @contact.url    http://www.swagger.io/support
// @contact.email  support@swagger.io

// @license.name  Apache 2.0
// @license.url   http://www.apache.org/licenses/LICENSE-2.0.html

// @host      localhost:8080
// @BasePath  /
func main() {
	router := gin.Default()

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

	host := "localhost"
	port := 8080
	addr := fmt.Sprintf("%s:%d", host, port)

	fmt.Printf("Servidor rodando em http://%s\n", addr)
	if err := router.Run(addr); err != nil {
		panic(err)
	}
}
