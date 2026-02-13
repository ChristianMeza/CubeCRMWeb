import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthRepository } from '../../domain/repositories/auth.repository';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authRepository = inject(AuthRepository);

  // No añadir token a peticiones de auth (usan cookies)
  const excludedEndpoints = ['/api/Auth/login', '/api/Auth/user', '/api/Auth/refresh', '/api/Auth/logout'];

  if (excludedEndpoints.some(endpoint => req.url.includes(endpoint))) {
    return next(req);
  }

  // Obtener el token desde memoria
  const token = authRepository.getAccessToken();

  if (!token) {
    return next(req);
  }

  const clonedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(clonedRequest);
};
