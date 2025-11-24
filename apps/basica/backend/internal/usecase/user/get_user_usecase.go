package user

import (
	"boilerplate-api/internal/domain/user"
)

type GetUserUseCase interface {
	Execute(id int) *user.User
}

type getUserUseCase struct{}

func NewGetUserUseCase() GetUserUseCase {
	return &getUserUseCase{}
}

func (uc getUserUseCase) Execute(id int) *user.User {
	userRepository := user.User{}
	return userRepository.GetUser(id)
}
