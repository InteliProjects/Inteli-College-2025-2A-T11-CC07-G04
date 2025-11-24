package user

import (
	"boilerplate-api/internal/api/v1/dto"
	"boilerplate-api/internal/domain/user"
)

type CreateUserUseCase interface {
	Execute(userData dto.CreateUserDto) bool
} 

type createUserUseCase struct { } 

func NewCreateUserUseCase () CreateUserUseCase {
	return &createUserUseCase{}
}

func (uc createUserUseCase) Execute(userData dto.CreateUserDto) bool{
	userRepository := user.User{}
	return userRepository.CreateUser(userData)
}

