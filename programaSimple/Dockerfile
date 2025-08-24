FROM golang:1.23.6-alpine AS builder

WORKDIR /programa

COPY main.go .

RUN go build -o programa main.go

FROM alpine:latest

WORKDIR /programa

COPY --from=builder //programa .

EXPOSE 8002

CMD ["./programa"]