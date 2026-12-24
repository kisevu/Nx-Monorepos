import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
  {
    path: 'admin-details',
    loadComponent: () => import('./admin-details.component'),
    title: 'Admin Data',
    outlet: 'admin-details',
  },
];
