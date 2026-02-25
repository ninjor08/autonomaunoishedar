import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly baseUrl = 'http://[::1]:3000';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<boolean> {
    const url =
      `${this.baseUrl}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;

    return this.http.get<Usuario[]>(url).pipe(
      map((usuarios: Usuario[]) => {
        const usuario = usuarios?.[0];

        if (!usuario) return false;

        // Guardado correctamente
        localStorage.setItem('sesion', 'true');
        localStorage.setItem('usuario', JSON.stringify(usuario));

        return true;
      })
    );
  }

  logout(): void {
    localStorage.removeItem('sesion');
    localStorage.removeItem('usuario');
  }

  estaLogueado(): boolean {
    return localStorage.getItem('sesion') === 'true';
  }

  obtenerUsuario(): Usuario | null {
    const data = localStorage.getItem('usuario');
    if (!data) return null;

    try {
      return JSON.parse(data) as Usuario;
    } catch {
      return null;
    }
  }
}

