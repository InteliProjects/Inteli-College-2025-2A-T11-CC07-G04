package email

import (
	"context"
	"errors"
	"fmt"
	"math/rand"
	"time"

	"ms-notifications/internal/domain/notification"
	"ms-notifications/internal/domain/notification/port"
)

type SendEmailUsecase struct {
	repo      port.NotificationRepository
	provider  port.EmailProvider
	store     port.IdempotencyStore
	clock     port.Clock
	retryMax  int
	retryBase time.Duration
	retryCap  time.Duration
}

type SendEmailConfig struct {
	RetryMax  int
	RetryBase time.Duration
	RetryCap  time.Duration
}

func NewSendEmailUsecase(repo port.NotificationRepository, provider port.EmailProvider, store port.IdempotencyStore, clock port.Clock, cfg SendEmailConfig) *SendEmailUsecase {
	if cfg.RetryMax <= 0 {
		cfg.RetryMax = 3
	}
	if cfg.RetryBase <= 0 {
		cfg.RetryBase = 200 * time.Millisecond
	}
	if cfg.RetryCap <= 0 {
		cfg.RetryCap = 3 * time.Second
	}
	return &SendEmailUsecase{
		repo:      repo,
		provider:  provider,
		store:     store,
		clock:     clock,
		retryMax:  cfg.RetryMax,
		retryBase: cfg.RetryBase,
		retryCap:  cfg.RetryCap,
	}
}

func (uc *SendEmailUsecase) Send(ctx context.Context, n *notification.EmailNotification) error {

	if n == nil {
		return errors.New("nil notification")
	}

	if uc.store != nil {
		key := fmt.Sprintf("email:%d", n.ID)
		ok, err := uc.store.CheckAndSet(ctx, key, 10*time.Minute)
		if err != nil {
			return err
		}
		if !ok {
			return nil
		}
	}

	delay := uc.retryBase
	for attempt := 0; attempt <= uc.retryMax; attempt++ {
		_, err := uc.provider.SendEmail(ctx, n)
		if err == nil {
			n.MessageStatus = notification.StatusSent
			now := uc.clock.Now()
			n.SentAt = &now
			if uerr := uc.repo.Update(ctx, n); uerr != nil {
				return uerr
			}
			return nil
		}

		if attempt == uc.retryMax {
			n.MessageStatus = notification.StatusFailed
			_ = uc.repo.Update(ctx, n)
			return err
		}

		sleep := delay
		if sleep > uc.retryCap {
			sleep = uc.retryCap
		}
		j := time.Duration(rand.Int63n(int64(sleep)))
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(j):
		}

		delay *= 2
	}

	return nil
}
