import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { TipificacionCalendarioRepository } from '../../domain/repositories/tipificacion-calendario.repository';
import { TipificacionCalendario } from '../../domain/entities/tipificacion-calendario.entity';
import { UpdateTipificacionCalendarioDto } from '../../domain/use-cases/tipificacion-calendario.use-cases';

@Injectable({ providedIn: 'root' })
export class TipificacionCalendarioRepositoryImpl extends TipificacionCalendarioRepository {
  private readonly apiUrl = `${environment.apiUrl}/TipificacionCalendario`;

  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  getAll(): Observable<TipificacionCalendario[]> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<TipificacionCalendario[]>(this.apiUrl).pipe(
      tap(() => this.loading.set(false)),
      catchError(err => {
        this.error.set('Error al obtener tipificaciones');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }

  getByCalendarioId(calendarioId: number): Observable<TipificacionCalendario[]> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<TipificacionCalendario[]>(`${this.apiUrl}/calendario/${calendarioId}`).pipe(
      tap(() => this.loading.set(false)),
      catchError(err => {
        this.error.set('Error al obtener tipificaciones del calendario');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }

  update(data: UpdateTipificacionCalendarioDto): Observable<void> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.put<void>(this.apiUrl, data).pipe(
      tap(() => this.loading.set(false)),
      catchError(err => {
        this.error.set('Error al actualizar tipificación');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }
}
