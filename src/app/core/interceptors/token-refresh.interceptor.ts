import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError, from } from 'rxjs';
import { AuthRepository } from '../../domain/repositories/auth.repository';
import { Router } from '@angular/router';

let isRefreshing = false;

export const tokenRefreshInterceptor: HttpInterceptorFn = (req, next) => {
  const authRepository = inject(AuthRepository);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (
        error.status === 401 &&
        !req.url.includes('/api/Auth/login') &&
        !req.url.includes('/api/Auth/refresh')
      ) {
        if (!isRefreshing) {
          isRefreshing = true;

          return from(authRepository.refreshToken()).pipe(
            switchMap((success) => {
              isRefreshing = false;

              if (success) {
                // Reintentar con el nuevo token desde memoria
                const token = authRepository.getAccessToken();
                const clonedRequest = req.clone({
                  setHeaders: {
                    Authorization: `Bearer ${token}`
                  }
                });

                return next(clonedRequest);
              } else {
                router.navigate(['/login']);
                return throwError(() => error);
              }
            }),
            catchError((err) => {
              isRefreshing = false;
              router.navigate(['/login']);
              return throwError(() => err);
            })
          );
        }
      }

      return throwError(() => error);
    })
  );
};
