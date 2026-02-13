import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AddNotificationUseCase } from '../../domain/use-cases/notification.use-cases';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const addNotification = inject(AddNotificationUseCase);
  const router = inject(Router);

  const notify = (
    title: string,
    message: string,
    variant: 'danger' | 'warning' | 'info'
  ) => {
    addNotification.execute({ title, message, variant });
  };

  const parseBadRequest = (error: HttpErrorResponse): string => {
    if (!error.error) return 'La solicitud es inválida.';
    if (typeof error.error === 'string') {
      return error.error;
    }
    // Priorizar el campo 'details' si existe (mensajes específicos del backend)
    if (error.error.details) {
      return error.error.details;
    }
    // Manejar errores de validación en array
    if (Array.isArray(error.error.validationErrors) && error.error.validationErrors.length > 0) {
      return error.error.validationErrors
        .map((e: any) => e.message || e)
        .join('\n');
    }
    if (Array.isArray(error.error.errors)) {
      return error.error.errors
        .map((e: any) => e.message || e)
        .join('\n');
    }
    return error.error.message || 'La solicitud es inválida.';
  };

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      // Error de red / cliente
      if (error.error instanceof ErrorEvent) {
        notify(
          'Error de conexión',
          'No se pudo conectar con el servidor. Verifica tu conexión a internet.',
          'danger'
        );
        return throwError(() => error);
      }

      switch (error.status) {

        case 400:
          notify('Error de validación', parseBadRequest(error), 'warning');
          break;

        case 401:
          if (req.url.includes('/login')) {
            notify(
              'Credenciales inválidas',
              parseBadRequest(error),
              'warning'
            );
          }
          break;

        case 403:
          notify('Acceso denegado', 'No tienes permisos para realizar esta acción.', 'danger');
          break;

        case 404:
          notify(
            'Recurso no encontrado',
            parseBadRequest(error),
            'warning'
          );
          break;

        case 409:
          notify(
            'Conflicto',
            error.error?.message || 'Ya existe un registro con estos datos.',
            'warning'
          );
          break;

        case 422:
          notify(
            'Error de validación',
            parseBadRequest(error),
            'warning'
          );
          break;

        case 500:
          notify(
            'Error del servidor',
            'Ocurrió un error en el servidor. Por favor intenta más tarde.',
            'danger'
          );
          break;

        case 503:
          notify(
            'Servicio no disponible',
            'El servicio está temporalmente fuera de línea. Intenta más tarde.',
            'danger'
          );
          break;

        default:
          notify(
            'Error inesperado',
            'Ha ocurrido un error. Por favor intenta nuevamente.',
            'danger'
          );
      }

      return throwError(() => error);
    })
  );
};
