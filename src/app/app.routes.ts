import { Routes } from '@angular/router';
import { Guardar } from './pages/guardar/guardar';
import { Leer } from './pages/leer/leer';

export const routes: Routes = [
    { path: 'guardar', component: Guardar },
    { path: 'leer', component: Leer }
];
