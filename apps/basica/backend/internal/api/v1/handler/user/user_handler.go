package user

import (
	"boilerplate-api/internal/api/v1/dto"
	"boilerplate-api/internal/usecase/user"
	"net/http"

	"github.com/gin-gonic/gin"
)

type UserHandler struct {
	UseCase user.CreateUserUseCase
}

func NewUserHandler(useCase user.CreateUserUseCase) *UserHandler {
	return &UserHandler{UseCase: useCase}
}

// @Summary     Cria um novo usuário
// @Description Recebe os dados do usuário e o cria no sistema
// @Tags        user
// @Accept      json
// @Produce     json
// @Param       user body dto.CreateUserRequestDto true "Dados do Usuário"
// @Success     201 {object} bool
// @Failure     400 {object} map[string]string
// @Router      /v1/user [post]
func (h *UserHandler) CreateUser(c *gin.Context) {
	var requestBody dto.CreateUserRequestDto
	if err := c.ShouldBindJSON(&requestBody); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, requestBody)

	status := h.UseCase.Execute(dto.CreateUserDto{Name: requestBody.Name, Age: requestBody.Age})
	c.IndentedJSON(http.StatusCreated, status)
}

// @Summary     Obtém um usuário por ID
// @Description Retorna os dados de um usuário específico
// @Tags        user
// @Produce     json
// @Param       id path int true "ID do Usuário"
// @Success     200 {object} user.User
// @Failure     400 {object} map[string]string
// @Failure     404 {object} map[string]string
// @Router      /v1/user/{id} [get]
func (h *UserHandler) GetUser(c *gin.Context) {
	var uri dto.GetUserRequestDto
	if err := c.ShouldBindUri(&uri); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	getUseCase := user.NewGetUserUseCase()
	foundUser := getUseCase.Execute(uri.ID)
	if foundUser == nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "user not found"})
		return
	}
	c.JSON(http.StatusOK, foundUser)
}

// @Summary     Atualiza um usuário
// @Description Atualiza os dados de um usuário existente
// @Tags        user
// @Accept      json
// @Produce     json
// @Param       id path int true "ID do Usuário"
// @Param       user body dto.UpdateUserBodyDto true "Novos Dados do Usuário"
// @Success     200 {object} map[string]string
// @Failure     400 {object} map[string]string
// @Failure     404 {object} map[string]string
// @Router      /v1/user/{id} [put]
func (h *UserHandler) UpdateUser(c *gin.Context) {
	var uri dto.UpdateUserUriDto
	if err := c.ShouldBindUri(&uri); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var body dto.UpdateUserBodyDto
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	updateUseCase := user.NewUpdateUserUseCase()
	success := updateUseCase.Execute(uri.ID, body.Name, body.Age)
	if !success {
		c.JSON(http.StatusNotFound, gin.H{"error": "user not found"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "user updated"})
}

// @Summary     Deleta um usuário
// @Description Remove um usuário pelo ID
// @Tags        user
// @Produce     json
// @Param       id path int true "ID do Usuário"
// @Success     200 {object} map[string]string
// @Failure     400 {object} map[string]string
// @Failure     404 {object} map[string]string
// @Router      /v1/user/{id} [delete]
func (h *UserHandler) DeleteUser(c *gin.Context) {
	var uri dto.DeleteUserRequestDto
	if err := c.ShouldBindUri(&uri); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	deleteUseCase := user.NewDeleteUserUseCase()
	success := deleteUseCase.Execute(uri.ID)
	if !success {
		c.JSON(http.StatusNotFound, gin.H{"error": "user not found"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "user deleted"})
}

// @Summary     Lista todos os usuários
// @Description Lista todos os usuários
// @Tags        user
// @Produce     json
// @Success     200 {array} user.User
// @Router      /v1/user [get]
func (h *UserHandler) GetAllUsers(c *gin.Context) {
	getAllUsersUseCase := user.NewGetAllUsersUseCase()
	users_list := getAllUsersUseCase.Execute()
	c.JSON(http.StatusOK, users_list)
}
