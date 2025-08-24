package main

import (
	"fmt"
	"log"
)

func main() {
	var numero int

	for {
		fmt.Print("Ingresa un número positivo (0 para salir): ")
		fmt.Scanln(&numero)

		if numero == 0 {
			log.Println("Saliendo del programa...")
			break
		}

		log.Println("Ingresaste:", numero)
	}
}
