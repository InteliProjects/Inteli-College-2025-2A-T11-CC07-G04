package user

import (
	"boilerplate-api/internal/domain/user"
)

type GetAllUsersUseCase interface {
	Execute() *[]user.User
}

type getAllUsersUseCase struct{}

func NewGetAllUsersUseCase() GetAllUsersUseCase {
	return &getAllUsersUseCase{}
}

func (uc getAllUsersUseCase) Execute() *[]user.User {
	userRepository := user.User{}
	users := userRepository.GetAll()
	return &users
}
