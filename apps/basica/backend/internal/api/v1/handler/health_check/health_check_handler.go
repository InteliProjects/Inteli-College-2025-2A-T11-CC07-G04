package health_check

import (
	"boilerplate-api/internal/usecase/health_check"
	"net/http"

	"github.com/gin-gonic/gin"
)

type HealthCheckHandler struct {
	UseCase health_check.HealthCheckUseCase
}

func NewHealthCheckHandler(useCase health_check.HealthCheckUseCase) *HealthCheckHandler {
	return &HealthCheckHandler{UseCase: useCase}
}

// @Summary		Retorna o status do serviço
// @Description	Testa se a API está viva
// @Tags			health
// @Produce		json
// @Success		200	{object}	health_check.HealthCheck
// @Router			/v1/health-check [get]
func (h *HealthCheckHandler) GetHealthCheck(c *gin.Context) {
	status := h.UseCase.GetStatus()
	c.IndentedJSON(http.StatusOK, status)
}
