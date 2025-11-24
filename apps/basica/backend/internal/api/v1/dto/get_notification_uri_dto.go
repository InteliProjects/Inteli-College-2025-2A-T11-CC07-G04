package dto

type GetNotificationUriDto struct {
	ID string `uri:"id" binding:"required,uuid"`
}
