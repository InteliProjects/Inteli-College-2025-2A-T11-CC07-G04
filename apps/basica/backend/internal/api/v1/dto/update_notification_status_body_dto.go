package dto

type UpdateNotificationStatusBodyDto struct {
	MessageStatus string `json:"status" binding:"required,oneof=PENDING SENT FAILED"`
}
