import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

/**
 * Guard de autorización basado en roles de usuario.
 * Restringe el acceso a rutas específicas (como el panel de administración)
 * comprobando si el usuario posee el metadato 'role' con valor 'admin'. (RA6 - Check 10)
 */
export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAdmin()) {
    return true;
  } else {
    alert('Acceso denegado: Solo para administradores.');
    router.navigate(['/home']);
    return false;
  }
};
