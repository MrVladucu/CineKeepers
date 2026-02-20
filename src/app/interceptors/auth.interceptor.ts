import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

/**
 * Interceptor funcional para la gestión de tokens JWT en peticiones salientes.
 * Adjunta automáticamente el token de acceso de la sesión actual en la cabecera
 * 'Authorization' de tipo 'Bearer'.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const session = authService.session(); // Obtenemos la sesión actual del Signal

  // Si tenemos un token de acceso, clonamos la petición y añadimos la cabecera Authorization
  if (session?.access_token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${session.access_token}`
      }
    });
    return next(authReq);
  }

  // Si no hay token, la petición sigue su curso original
  return next(req);
};
