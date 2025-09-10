import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/shotlists', pathMatch: 'full' },
  { 
    path: 'shotlists', 
    loadComponent: () => import('./components/shotlist-list/shotlist-list.component').then(m => m.ShotlistListComponent)
  },
  { 
    path: 'shotlists/:id', 
    loadComponent: () => import('./components/shotlist-detail/shotlist-detail.component').then(m => m.ShotlistDetailComponent)
  },
  { 
    path: 'planner', 
    loadComponent: () => import('./components/planner/planner.component').then(m => m.PlannerComponent)
  },
  { 
    path: 'templates', 
    loadComponent: () => import('./components/template-list/template-list.component').then(m => m.TemplateListComponent)
  },
  { path: '**', redirectTo: '/shotlists' }
];
