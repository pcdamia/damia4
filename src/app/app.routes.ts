import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent)
  },
  {
    path: 'insights',
    loadComponent: () => import('./features/insights/insights.component').then(m => m.InsightsComponent)
  },
  {
    path: 'insights/smart-office',
    loadComponent: () => import('./features/insights/smart-office/smart-office.component').then(m => m.SmartOfficeComponent)
  },
  {
    path: 'insights/network-security',
    loadComponent: () => import('./features/insights/network-security/network-security.component').then(m => m.NetworkSecurityComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
