import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  mensaje = '';

  constructor(private authService: AuthService, private router: Router) {}

  ingresar(): void {
    this.mensaje = '';

    const email = this.email.trim();
    const password = this.password;

    if (!email || !password) {
      this.mensaje = 'Ingrese email y contraseña.';
      return;
    }

    this.authService.login(email, password).subscribe({
      next: (ok: boolean) => {
        if (ok) {
          this.router.navigateByUrl('/catalogo-api');
          return;
        }
        this.mensaje = 'Credenciales incorrectas.';
      },
      error: () => {
        this.mensaje = 'No se pudo conectar con la API local.';
      },
    });
  }
}
