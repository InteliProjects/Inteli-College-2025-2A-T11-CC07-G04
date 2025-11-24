package health_check

import (
	"ms_events/internal/domain/entity/health_check"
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
