package dto

type CreateNotificationRequestDto struct {
	Subject string   `json:"subject" binding:"required,min=1,max=200"`
	Text    string   `json:"text"    binding:"required,min=1"`
	TO      []string `json:"to"      binding:"required,unique,min=1,dive,required,email"`
	CC      []string `json:"cc"      binding:"omitempty,unique,dive,required,email"`
	BCC     []string `json:"bcc"     binding:"omitempty,unique,dive,required,email"`

	SendAt string `json:"send_at" binding:"omitempty,datetime=2006-01-02T15:04:05Z07:00"`
}
