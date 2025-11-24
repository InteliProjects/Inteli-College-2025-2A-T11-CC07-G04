package user

import (
	"boilerplate-api/internal/domain/user"
)

type UpdateUserUseCase interface {
	Execute(id int, name string, age int) bool
}

type updateUserUseCase struct{}

func NewUpdateUserUseCase() UpdateUserUseCase {
	return &updateUserUseCase{}
}

func (uc updateUserUseCase) Execute(id int, name string, age int) bool {
	userRepository := user.User{}
	return userRepository.UpdateUser(id, name, age)
}
