import { Routes } from '@angular/router';
import { Guardar } from './pages/guardar/guardar';
import { Leer } from './pages/leer/leer';
import { Editar } from './pages/editar/editar';

export const routes: Routes = [
    { path: 'guardar', component: Guardar },
    { path: 'leer', component: Leer },
    { path: 'editar/:id', component: Editar },

];
