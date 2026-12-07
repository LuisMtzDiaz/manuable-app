import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/cotizaciones/pages/cotizador/cotizador')
        .then(m => m.Cotizador)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login')
        .then(m => m.Login)
  },

  {
    path: 'admin/leads',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/leads/pages/leads/leads')
        .then(m => m.Leads)
  },

  {
    path: '**',
    redirectTo: ''
  }

];