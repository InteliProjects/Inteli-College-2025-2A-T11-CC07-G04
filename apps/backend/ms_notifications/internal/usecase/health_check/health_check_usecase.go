package health_check

import (
	"ms-notifications/internal/domain/health_check"
)

type HealthCheckUseCase interface {
	GetStatus() *health_check.HealthCheck
}

type healthCheckUseCase struct{}

func NewHealthCheckUseCase() HealthCheckUseCase {
	return &healthCheckUseCase{}
}

func (uc *healthCheckUseCase) GetStatus() *health_check.HealthCheck {
	return &health_check.HealthCheck{Status: "healthy"}
}
