import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.html'
})
export class Login {

  email = '';
  password = '';
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ingresar(): void {
    this.authService.login(this.email, this.password).subscribe({
      next: (respuesta: any) => {

        if (respuesta.token || respuesta.valido) {
          localStorage.setItem('token', respuesta.token || '');
          this.authService.guardarSesion(respuesta);
          this.router.navigate(['/habitaciones']);
        } else {
          this.error = respuesta.mensaje || 'Credenciales incorrectas';
        }
      },
      error: () => {
        this.error = 'Error al conectar con el servidor';
      }
    });
  }
}