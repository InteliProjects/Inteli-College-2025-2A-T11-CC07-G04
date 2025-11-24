package dto

type GetUserRequestDto struct {
	ID int `uri:"id" binding:"required"`
}
