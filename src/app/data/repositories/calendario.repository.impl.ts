import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { CalendarioRepository } from '../../domain/repositories/calendario.repository';
import { Calendario } from '../../domain/entities/calendario.entity';

@Injectable({ providedIn: 'root' })
export class CalendarioRepositoryImpl extends CalendarioRepository {
  private readonly apiUrl = `${environment.apiUrl}/Calendario`;

  calendarios = signal<Calendario[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  getCalendarios(): Observable<Calendario[]> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<any[]>(this.apiUrl).pipe(
      map(response => response.map(data => this.mapToCalendario(data))),
      tap(calendarios => {
        this.calendarios.set(calendarios);
        this.loading.set(false);
      }),
      catchError(err => {
        this.error.set('Error al obtener calendarios');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }

  getCalendarioById(id: number): Observable<Calendario> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(data => this.mapToCalendario(data)),
      tap(() => this.loading.set(false)),
      catchError(err => {
        this.error.set('Error al obtener el calendario');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }

  updateCalendario(data: {
    calendarioID: number;
    horaInicio: string;
    horaFin: string;
    diasAnticipacionMaxima: number;
    intervaloSlots: number;
  }): Observable<Calendario> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.put<any>(this.apiUrl, data).pipe(
      map(response => this.mapToCalendario(response)),
      tap(() => this.loading.set(false)),
      catchError(err => {
        this.error.set('Error al actualizar el calendario');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }

  private mapToCalendario(data: any): Calendario {
    return new Calendario(
      data.calendarioID,
      data.nombreCalendario,
      data.descripcion,
      data.horaInicio,
      data.horaFin,
      data.diasAnticipacionMaxima,
      data.intervaloSlots,
      data.activo,
      new Date(data.fechaCreacion),
      data.usuarioCreacion
    );
  }
}
