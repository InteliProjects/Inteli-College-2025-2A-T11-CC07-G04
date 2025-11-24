package middleware

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// CustomError permite lançar erros personalizados com código, mensagem e detalhes
// Use: c.Error(middleware.NewCustomError("ERR_CODE", "Mensagem", detalhes))
type CustomError struct {
	Code    string      `json:"code"`
	Message string      `json:"message"`
	Data    interface{} `json:"data,omitempty"`
	Details []string    `json:"detailsMessage,omitempty"`
}

func (e *CustomError) Error() string {
	return e.Message
}

func NewCustomError(code, message string, details []string) *CustomError {
	return &CustomError{
		Code:    code,
		Message: message,
		Details: details,
	}
}

func ErrorHandler() gin.HandlerFunc {
	return func(c *gin.Context) {
		defer func() {
			if rec := recover(); rec != nil {
				c.AbortWithStatusJSON(http.StatusInternalServerError, CustomError{
					Code:    "INTERNAL_ERROR",
					Message: "Internal Server Error",
					Details: []string{rec.(string)},
				})
				return
			}
		}()
		c.Next()

		if len(c.Errors) > 0 {
			// Se o erro for CustomError, retorne no formato customizado
			if customErr, ok := c.Errors.Last().Err.(*CustomError); ok {
				c.AbortWithStatusJSON(http.StatusBadRequest, customErr)
			} else {
				c.AbortWithStatusJSON(http.StatusBadRequest, CustomError{
					Code:    "REQUEST_ERROR",
					Message: c.Errors.String(),
				})
			}
		}
	}
}
