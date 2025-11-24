package health_check

import (
	"ms-notifications/internal/usecase/health_check"
	"net/http"

	"github.com/gin-gonic/gin"
)

type HealthCheckHandler struct {
	UseCase health_check.HealthCheckUseCase
}

func NewHealthCheckHandler(useCase health_check.HealthCheckUseCase) *HealthCheckHandler {
	return &HealthCheckHandler{UseCase: useCase}
}

// GetHealthCheck godoc
// @Summary Verificação de saúde da aplicação
// @Description Retorna o status de funcionamento do microservice de notificações, indicando se está operacional e pronto para receber requisições
// @Tags Health
// @Produce json
// @Success 200 {object} health_check.HealthCheck "Serviço funcionando normalmente"
// @Router /v1/health-check [get]
func (h *HealthCheckHandler) GetHealthCheck(c *gin.Context) {
	status := h.UseCase.GetStatus()
	c.IndentedJSON(http.StatusOK, status)
}
