package dto

type DeleteUserRequestDto struct {
	ID int `uri:"id" binding:"required"`
}
