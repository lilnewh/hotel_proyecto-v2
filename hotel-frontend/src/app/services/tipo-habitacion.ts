import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TipoHabitacion {
  id?: number;
  nombre: string;
  descripcion: string;
  precioNoche: number;
}

@Injectable({
  providedIn: 'root'
})
export class TipoHabitacionService {

  private apiUrl = 'http://localhost:8080/tipos_habitacion';

  constructor(private http: HttpClient) { }

  listar(): Observable<TipoHabitacion[]> {
    return this.http.get<TipoHabitacion[]>(this.apiUrl);
  }

  crear(tipo: TipoHabitacion): Observable<TipoHabitacion> {
    return this.http.post<TipoHabitacion>(this.apiUrl, tipo);
  }

  actualizar(id: number, tipo: TipoHabitacion): Observable<TipoHabitacion> {
    return this.http.put<TipoHabitacion>(`${this.apiUrl}/${id}`, tipo);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}