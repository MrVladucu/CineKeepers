import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

/**
 * Guard de navegación para la protección de rutas privadas.
 * Verifica si existe una sesión activa en el AuthService antes de permitir el acceso.
 * Si no está autenticado, redirige al usuario a la página de login.
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);


  // Verificamos si hay sesión activa en Supabase
  if (authService.session()) {
    return true;
  } else {
    // Si no hay sesión, redirigimos al login
    router.navigate(['/login']);
    return false;
  }


};
