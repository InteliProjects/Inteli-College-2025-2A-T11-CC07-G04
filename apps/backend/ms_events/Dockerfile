## Build stage
FROM golang:1.23-bookworm AS builder
WORKDIR /src

# Cache deps
COPY go.mod go.sum ./
RUN go mod download

# Copy source and build
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags "-s -w" -o /out/ms_events ./cmd/api

## Runtime stage
FROM ubuntu:22.04
WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates tzdata \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /logs

COPY --from=builder /out/ms_events /app/ms_events
COPY api/v1/swagger /app/api/v1/swagger

COPY start-with-logs.sh /app/start-with-logs.sh

RUN chmod +x /app/ms_events /app/start-with-logs.sh \
    && useradd -u 10001 -r -s /usr/sbin/nologin appuser \
    && chown -R appuser:appuser /app /logs
USER appuser

EXPOSE 8082

CMD ["/app/start-with-logs.sh"]