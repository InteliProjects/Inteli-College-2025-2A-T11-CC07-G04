package dto

type DeleteNotificationUriDto struct {
	ID string `uri:"id" binding:"required,uuid"`
}
