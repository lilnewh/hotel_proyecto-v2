import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Habitaciones } from './habitaciones/habitaciones';
import { Usuarios } from './usuarios/usuarios';
import { TipoHabitacionComponent } from './tipo-habitacion/tipo-habitacion';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'habitaciones', component: Habitaciones },
    { path: 'usuarios', component: Usuarios },
    { path: 'tipo-habitacion', component: TipoHabitacionComponent },
];