import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginResponse {
  token?: string;
  valido?: boolean;
  mensaje?: string;
  id?: number;
  nombre?: string;
  email?: string;
  rol?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/auth';
  private platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient) { }

  private esNavegador(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(email: string, contrasena: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, {
      email,
      contrasena
    });
  }

  guardarSesion(usuario: LoginResponse): void {
    if (!this.esNavegador()) return;

    localStorage.setItem('rol', usuario.rol || '');
    localStorage.setItem('nombre', usuario.nombre || '');
    localStorage.setItem('email', usuario.email || '');
  }

  logout(): void {
    if (!this.esNavegador()) return;
    localStorage.clear();
  }

  estaLogueado(): boolean {
    if (!this.esNavegador()) return false;
    return localStorage.getItem('rol') !== null;
  }

  obtenerRol(): string | null {
    if (!this.esNavegador()) return null;
    return localStorage.getItem('rol');
  }

  esAdmin(): boolean {
    return this.obtenerRol() === 'ADMIN';
  }
}