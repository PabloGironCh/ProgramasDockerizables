package main

import (
	"encoding/json"
	"log"
	"net/http"
)

const (
	nombreAPI  = "API1"
	nombreVM   = "VM1"
	nombreEstu = "Nombre_Creador"
	carnet     = "12345678"
)

type respuesta struct {
	Mensaje string `json:"mensaje"`
}

func handler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	msg := "Hola, responde la API: " + nombreAPI + " en la " + nombreVM +
		", desarrollada por el estudiante " + nombreEstu + " con carnet: " + carnet

	resp := respuesta{Mensaje: msg}

	json.NewEncoder(w).Encode(resp)
}

func main() {
	http.HandleFunc("/api1", handler)
	log.Fatal(http.ListenAndServe(":8001", nil))
}
