import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * authGuard:
 * Interceptor de rutas que verifica si hay una sesión activa.
 * Si el usuario está logueado (true), permite el acceso a la ruta.
 * Si no (null), redirige a la pantalla principal de Login.
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  return router.parseUrl('/');
};
