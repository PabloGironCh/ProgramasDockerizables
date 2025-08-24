import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  mensaje = 'Esperando saludo...';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.cargarSaludo();
  }

  cargarSaludo() {
    this.api.getSaludo().subscribe({
      next: (data: { mensaje: string }) => this.mensaje = data.mensaje,
      error: () => this.mensaje = 'Error al conectar con backend 😢'
    });
  }
}
