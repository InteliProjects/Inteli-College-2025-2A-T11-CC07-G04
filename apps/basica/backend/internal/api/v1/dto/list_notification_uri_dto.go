package dto

type ListNotificationsQueryDto struct {
	MessageStatus string `form:"status" binding:"omitempty,oneof=PENDING SENT FAILED"`
}
