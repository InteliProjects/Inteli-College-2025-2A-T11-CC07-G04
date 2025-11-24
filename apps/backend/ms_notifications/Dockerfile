## Build stage
FROM golang:1.23-bookworm AS builder
WORKDIR /src

# Cache deps
COPY go.mod go.sum ./
RUN go mod download

# Copy source and build
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags "-s -w" -o /out/ms_notifications ./cmd/api

## Runtime stage
FROM ubuntu:22.04
WORKDIR /app

# Dependências mínimas de runtime
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates tzdata \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /logs

# Binário e assets
COPY --from=builder /out/ms_notifications /app/ms_notifications
COPY api/v1/swagger /app/api/v1/swagger

# If there's a start script, use it; otherwise run binary directly
# We'll tee logs similar to other services
RUN echo '#!/bin/sh\n/app/ms_notifications 2>&1 | tee /logs/ms_notifications.log' > /app/start-with-logs.sh \
    && chmod +x /app/ms_notifications /app/start-with-logs.sh \
    && useradd -u 10001 -r -s /usr/sbin/nologin appuser \
    && chown -R appuser:appuser /app /logs
USER appuser

# just metadata (port is specified on /apps/backend/ms_notifications/cmd/api/main.go)
EXPOSE 8080

CMD ["/app/start-with-logs.sh"]
