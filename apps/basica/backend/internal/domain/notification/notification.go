package notification

import (
	"fmt"
	"net/mail"
	"time"
)

type EmailAddress string

//// Função pra validar apenas um email

func NewEmailAddress(s string) (EmailAddress, error) {

	_, err := mail.ParseAddress(s)

	if err != nil {
		return "", fmt.Errorf("invalid email address: %w", err)
	}
	return EmailAddress(s), nil
}

///// Função pra validar multiplos emails em um slice

func ParseEmailAddresses(list []string) ([]EmailAddress, error) {
	out := make([]EmailAddress, 0, len(list))

	for _, s := range list {
		e, err := NewEmailAddress(s)
		if err != nil {
			return nil, err
		}
		out = append(out, e)
	}

	return out, nil
}

type Status string

const (
	StatusPending Status = "PENDING"
	StatusSent    Status = "SENT"
	StatusFailed  Status = "FAILED"
)

type EmailNotification struct {
	ID int

	Subject string

	Text string

	To []EmailAddress

	CC []EmailAddress

	BCC []EmailAddress

	ScheduledAt *time.Time

	SentAt *time.Time

	ProviderMessageID *string

	MessageStatus Status

	Error *string

	CreatedAt time.Time

	UpdatedAt time.Time
}

var newID int = 1

func NewEmailNotification(subject, text string, to, cc, bcc []EmailAddress, scheduledAt *time.Time) (*EmailNotification, error) {
	if subject == "" {
		return nil, fmt.Errorf("assunto do e-mail é necessário")
	}
	if text == "" {
		return nil, fmt.Errorf("texto do email é necessário")
	}
	if len(to) == 0 {
		return nil, fmt.Errorf("pelo menos um destinatário é necessário")
	}

	now := time.Now().UTC()

	n := &EmailNotification{
		ID:            newID,
		Subject:       subject,
		Text:          text,
		To:            append([]EmailAddress(nil), to...),
		CC:            append([]EmailAddress(nil), cc...),
		BCC:           append([]EmailAddress(nil), bcc...),
		ScheduledAt:   scheduledAt,
		MessageStatus: StatusPending,
		CreatedAt:     now,
		UpdatedAt:     now,
	}

	return n, nil
}

func (n *EmailNotification) MarkSent(providerMsgID string, when time.Time) {
	n.ProviderMessageID = &providerMsgID
	t := when.UTC()
	n.SentAt = &t
	n.MessageStatus = StatusSent
	n.UpdatedAt = t
}

func (n *EmailNotification) MarkFailed(reason string, when time.Time) {
	n.Error = &reason
	t := when.UTC()
	n.MessageStatus = StatusFailed
	n.UpdatedAt = t
}

func (n *EmailNotification) Reschedule(at time.Time) error {
	if n.MessageStatus != StatusPending {
		return fmt.Errorf("apenas notificações pendentes podem ser reprogramadas")
	}

	t := at.UTC()
	n.ScheduledAt = &t

	n.UpdatedAt = t

	return nil
}
