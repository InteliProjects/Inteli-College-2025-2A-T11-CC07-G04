package main

import (
	"fmt"
	_ "ms-notifications/api/v1/swagger"
	"ms-notifications/internal/api"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

// @title           API de Notificações por Email
// @version         1.0
// @description     Microservice responsável pelo gerenciamento e envio de notificações por email. Permite criar, listar, agendar e acompanhar o status das notificações enviadas.
// @termsOfService  http://swagger.io/terms/

// @contact.name   Suporte da API
// @contact.url    http://www.swagger.io/support
// @contact.email  suporte@empresa.com

// @license.name  Apache 2.0
// @license.url   http://www.apache.org/licenses/LICENSE-2.0.html

// @host      localhost:8080
// @BasePath  /
// @schemes   http https

// @tag.name Notifications
// @tag.description Operações relacionadas ao gerenciamento de notificações por email

// @tag.name Health
// @tag.description Verificação de saúde da aplicação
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

	host := "0.0.0.0"
	port := 8080
	addr := fmt.Sprintf("%s:%d", host, port)

	fmt.Printf("Servidor rodando em http://%s\n", addr)
	if err := router.Run(addr); err != nil {
		panic(err)
	}
}
