import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { Habitacion, HabitacionService } from '../services/habitacion';

@Component({
  selector: 'app-habitaciones',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './habitaciones.html'
})
export class Habitaciones implements OnInit {

  habitaciones: Habitacion[] = [];

  habitacion: Habitacion = {
    numero: '',
    piso: 1,
    capacidad: 1,
    disponible: true
  };

  editando = false;

  constructor(
    private habitacionService: HabitacionService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.habitacionService.listar().subscribe({
      next: (data) => {
        this.habitaciones = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar habitaciones:', error);
      }
    });
  }
  guardar(): void {
    if (this.editando && this.habitacion.id) {
      this.habitacionService.actualizar(this.habitacion.id, this.habitacion).subscribe(() => {
        this.limpiar();
        this.listar();
      });
    } else {
      this.habitacionService.crear(this.habitacion).subscribe(() => {
        this.limpiar();
        this.listar();
      });
    }
  }

  editar(h: Habitacion): void {
    this.habitacion = { ...h };
    this.editando = true;
  }

  eliminar(id?: number): void {
    if (!id) return;

    this.habitacionService.eliminar(id).subscribe(() => {
      this.listar();
    });
  }

  limpiar(): void {
    this.habitacion = {
      numero: '',
      piso: 0,
      capacidad: 0,
      disponible: true
    };
    this.editando = false;
  }
}