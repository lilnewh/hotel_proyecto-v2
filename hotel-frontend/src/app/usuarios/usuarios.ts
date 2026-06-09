import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Usuario, UsuarioService } from '../services/usuario';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './usuarios.html',
})
export class Usuarios implements OnInit {

  usuarios: Usuario[] = [];

  mostrarPassword = false;

  usuario: Usuario = {
    nombre: '',
    email: '',
    contrasena: '',
    rol: 'CLIENTE',
    activo: true
  };

  editando = false;

  constructor(
    private usuarioService: UsuarioService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.usuarioService.listar().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
      }
    });
  }

  guardar(): void {
    if (this.editando && this.usuario.id) {
      this.usuarioService.actualizar(this.usuario.id, this.usuario).subscribe(() => {
        this.limpiar();
        this.listar();
      });
    } else {
      this.usuarioService.crear(this.usuario).subscribe(() => {
        this.limpiar();
        this.listar();
      });
    }
  }

  editar(u: Usuario): void {
    this.usuario = { ...u };
    this.editando = true;
  }

  eliminar(id?: number): void {
    if (!id) return;

    this.usuarioService.eliminar(id).subscribe(() => {
      this.listar();
    });
  }

  limpiar(): void {
    this.usuario = {
      nombre: '',
      email: '',
      contrasena: '',
      rol: 'CLIENTE',
      activo: true
    };
    this.editando = false;
  }

}