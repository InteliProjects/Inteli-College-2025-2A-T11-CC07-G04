package smtp

import (
	"os"
	"strconv"
	"time"
)

type TLSMode string

const (
	TLSModeStartTLS TLSMode = "starttls"
	TLSModeTLS      TLSMode = "tls"
	TLSModeNone     TLSMode = "insecure"
)

type Config struct {
	Host      string
	Port      int
	Username  string
	Password  string
	From      string
	TLSMode   TLSMode
	PoolSize  int
	Timeout   time.Duration
	RetryMax  int
	RetryBase time.Duration
	RetryCap  time.Duration
}

func env(k, def string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}

	return def
}

func FromEnv() Config {

	port, _ := strconv.Atoi(env("SMTP_PORT", "587"))
	pool, _ := strconv.Atoi(env("SMTP_POOL_SIZE", "2"))
	timeoutMs, _ := strconv.Atoi(env("SMTP_TIMEOUT_MS", "5000"))
	retryMax, _ := strconv.Atoi(env("SMTP_RETRY_MAX", "3"))
	retryBaseMs, _ := strconv.Atoi(env("SMTP_RETRY_BASE_MS", "200"))
	retryCapMs, _ := strconv.Atoi(env("SMTP_RETRY_CAP_MS", "3000"))
	return Config{
		Host:      os.Getenv("SMTP_HOST"),
		Port:      port,
		Username:  os.Getenv("SMTP_USERNAME"),
		Password:  os.Getenv("SMTP_PASSWORD"),
		From:      os.Getenv("SMTP_FROM"),
		TLSMode:   TLSMode(env("SMTP_TLS_MODE", "starttls")),
		PoolSize:  pool,
		Timeout:   time.Duration(timeoutMs) * time.Millisecond,
		RetryMax:  retryMax,
		RetryBase: time.Duration(retryBaseMs) * time.Millisecond,
		RetryCap:  time.Duration(retryCapMs) * time.Millisecond,
	}
}
