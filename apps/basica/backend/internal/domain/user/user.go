package user

import "boilerplate-api/internal/api/v1/dto"

type User struct {
	ID   int
	Name string
	Age  int
}

var users = []User{}
var nextID = 1

func (u User) CreateUser(newUser dto.CreateUserDto) bool {
	user := User{
		ID:   nextID,
		Name: newUser.Name,
		Age:  newUser.Age,
	}
	users = append(users, user)
	nextID++
	return true
}

func (u User) GetUser(id int) *User {
	for _, usr := range users {
		if usr.ID == id {
			return &usr
		}
	}
	return nil
}

func (u User) UpdateUser(id int, name string, age int) bool {
	for i, usr := range users {
		if usr.ID == id {
			users[i].Name = name
			users[i].Age = age
			return true
		}
	}
	return false
}

func (u User) DeleteUser(id int) bool {
	for i, usr := range users {
		if usr.ID == id {
			users = append(users[:i], users[i+1:]...)
			return true
		}
	}
	return false
}

func (u User) GetAll() []User {
	return users
}
