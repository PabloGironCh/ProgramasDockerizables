FROM golang:1.23.6-alpine AS builder

WORKDIR /app

COPY main.go .

RUN go build -o api main.go

FROM alpine:latest

WORKDIR /app

COPY --from=builder /app/api .

EXPOSE 8001

CMD ["./api"]