import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

interface ProductoApi {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock?: number;
  imagenUrl?: string;
}

@Component({
  selector: 'app-catalogo-api',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './catalogo-api.html',
  styleUrl: './catalogo-api.css',
})
export class CatalogoApi implements OnInit {
  productos: ProductoApi[] = [];
  cargando = true;
  error = '';

  private readonly baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.cargando = true;
    this.error = '';

    this.http.get<ProductoApi[]>(`${this.baseUrl}/productos`).subscribe({
      next: (data) => {
        this.productos = data ?? [];
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudo cargar productos desde la API local.';
        this.cargando = false;
      },
    });
  }

  cerrarSesion(): void {
    this.authService.logout();
    // el guard te mandará a /login si vuelves a entrar
  }
}
