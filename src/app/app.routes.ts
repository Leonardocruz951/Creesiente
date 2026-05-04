import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { authGuard } from './core/guards/auth.guard';

/**
 * Rutas de la aplicación:
 * - Define las rutas Lazy-Loaded usando `loadComponent` para optimizar el rendimiento.
 * - Protege las rutas internas (dashboard, profile, saved, chat) con `authGuard`,
 *   evitando el acceso a usuarios no autenticados.
 * - Redirige cualquier ruta no encontrada (`**`) a la página principal.
 */
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { 
    path: 'dashboard', 
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) 
  },
  { 
    path: 'profile/:id', 
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent) 
  },
  { 
    path: 'saved', 
    canActivate: [authGuard],
    loadComponent: () => import('./features/saved/saved.component').then(m => m.SavedComponent) 
  },
  { 
    path: 'chat', 
    canActivate: [authGuard],
    loadComponent: () => import('./features/chat/chat.component').then(m => m.ChatComponent) 
  },
  { path: '**', redirectTo: '' }
];
