package user

import (
	"boilerplate-api/internal/domain/user"
)

type DeleteUserUseCase interface {
	Execute(id int) bool
}

type deleteUserUseCase struct{}

func NewDeleteUserUseCase() DeleteUserUseCase {
	return &deleteUserUseCase{}
}

func (uc deleteUserUseCase) Execute(id int) bool {
	userRepository := user.User{}
	return userRepository.DeleteUser(id)
}
