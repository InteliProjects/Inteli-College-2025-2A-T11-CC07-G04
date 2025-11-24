package smtp

import (
	"context"
	"crypto/tls"
	"fmt"

	"ms-notifications/internal/domain/notification"

	// mail "gopkg.in/gomail.v2" // maintained API with pooling
	mail "github.com/go-gomail/gomail" // original repo without pooling
)

type SMTPClient struct {
	from string
	pool *mail.Dialer
}

// funcao pra transformar enderecoes de email em string
func emailAddressesToStrings(addresses []notification.EmailAddress) []string {
	result := make([]string, len(addresses))
	for i, addr := range addresses {
		result[i] = string(addr)
	}
	return result
}

func NewSMTPClient(cfg Config) (*SMTPClient, error) {
	d := mail.NewDialer(cfg.Host, cfg.Port, cfg.Username, cfg.Password)

	// if cfg.Timeout > 0 {
	//     d.Timeout = cfg.Timeout
	// }

	switch cfg.TLSMode {
	case TLSModeStartTLS:
		d.TLSConfig = &tls.Config{ServerName: cfg.Host}
	case TLSModeTLS:
		d.SSL = true
		d.TLSConfig = &tls.Config{ServerName: cfg.Host}
	default:
		d.TLSConfig = &tls.Config{InsecureSkipVerify: true}
	}

	return &SMTPClient{
		from: cfg.From,
		pool: d,
	}, nil
}

func (s *SMTPClient) SendEmail(ctx context.Context, n *notification.EmailNotification) (string, error) {

	m := mail.NewMessage()

	m.SetHeader("From", s.from)

	m.SetHeader("To", emailAddressesToStrings(n.To)...)
	if len(n.CC) > 0 {
		m.SetHeader("Cc", emailAddressesToStrings(n.CC)...)
	}
	if len(n.BCC) > 0 {
		m.SetHeader("Bcc", emailAddressesToStrings(n.BCC)...)
	}

	m.SetHeader("Subject", n.Subject)

	m.SetBody("text/plain", n.Text)

	errCh := make(chan error, 1)
	go func() { errCh <- s.pool.DialAndSend(m) }()
	select {
	case <-ctx.Done():
		return "", ctx.Err()
	case err := <-errCh:
		if err != nil {
			return "", err
		}
	}

	return fmt.Sprintf("smtp-%d", n.ID), nil
}
