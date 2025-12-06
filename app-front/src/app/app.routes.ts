import { Routes } from '@angular/router';
import { PruebaList } from './components/prueba-list/prueba-list'; 

export const routes: Routes = [
  { path: 'pruebas', component: PruebaList },
  { path: '', redirectTo: '/pruebas', pathMatch: 'full' }
];