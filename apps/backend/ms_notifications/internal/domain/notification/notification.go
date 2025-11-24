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
	StatusPending Status = "PENDING" // @Description Notificação criada e aguardando envio
	StatusSent    Status = "SENT"    // @Description Notificação enviada com sucesso
	StatusFailed  Status = "FAILED"  // @Description Falha no envio da notificação
)

type EmailNotification struct {
	ID int `json:"id" example:"42"`

	Subject string `json:"subject" example:"Confirmação de Pedido #12345"`

	Text string `json:"text" example:"Olá João, seu pedido foi confirmado e será entregue em 2 dias úteis."`

	To []EmailAddress `json:"to" example:"joao.silva@email.com,cliente@empresa.com"`

	CC []EmailAddress `json:"cc" example:"vendas@empresa.com"`

	BCC []EmailAddress `json:"bcc" example:"auditoria@empresa.com"`

	ScheduledAt *time.Time `json:"scheduled_at,omitempty" example:"2025-08-29T10:30:00Z"`

	SentAt *time.Time `json:"sent_at,omitempty" example:"2025-08-29T10:32:15Z"`

	ProviderMessageID *string `json:"provider_message_id,omitempty" example:"msg_12345abcdef"`

	MessageStatus Status `json:"message_status" example:"SENT"`

	Error *string `json:"error,omitempty" example:""`

	CreatedAt time.Time `json:"created_at" example:"2025-08-29T10:30:00Z"`

	UpdatedAt time.Time `json:"updated_at" example:"2025-08-29T10:32:15Z"`
}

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
		ID:            0, // ID será definido pelo repository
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
