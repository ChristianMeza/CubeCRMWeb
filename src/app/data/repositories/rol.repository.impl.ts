import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { RolRepository } from '../../domain/repositories/rol.repository';
import { Rol } from '../../domain/entities/rol.entity';

@Injectable({ providedIn: 'root' })
export class RolRepositoryImpl extends RolRepository {
  private readonly apiUrl = `${environment.apiUrl}/Rol`;

  roles = signal<Rol[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  getRoles(): Observable<Rol[]> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<any[]>(this.apiUrl).pipe(
      map(response => response.map(data => this.mapToRol(data))),
      tap(roles => {
        this.roles.set(roles);
        this.loading.set(false);
      }),
      catchError(err => {
        this.error.set('Error al obtener roles');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }

  private mapToRol(data: any): Rol {
    return new Rol(
      data.rolID,
      data.codigoRol,
      data.nombreRol,
      data.descripcion,
      data.activo,
      data.fechaCreacion,
      data.usuarioCreacion
    );
  }
}
