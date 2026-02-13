import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PerfilRepository } from '../../domain/repositories/perfil.repository';
import { Perfil } from '../../domain/entities/perfil.entity';
import { PagedResult } from '../../domain/models/paged-result.model';
import { QueryParameters } from '../../domain/models/query-parameters.model';

@Injectable({ providedIn: 'root' })
export class PerfilRepositoryImpl extends PerfilRepository {
  private readonly apiUrl = `${environment.apiUrl}/Rol`;

  perfiles = signal<Perfil[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  pagedResult = signal<PagedResult<Perfil> | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getPerfiles(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.get<any[]>(this.apiUrl).toPromise();
      const perfiles = response?.map(data => this.mapToPerfil(data)) || [];
      this.perfiles.set(perfiles);
    } finally {
      this.loading.set(false);
    }
  }

  private mapToPerfil(data: any): Perfil {
    return new Perfil(
      data.rolID,
      data.codigoRol,
      data.nombreRol,
      data.descripcion,
      data.activo ?? true,
      new Date(data.fechaCreacion),
      data.usuarioCreacion ?? 'SYSTEM'
    );
  }

  getPerfilesPaged(params: QueryParameters): Observable<PagedResult<Perfil>> {
    this.loading.set(true);
    this.error.set(null);

    let httpParams = new HttpParams()
      .set('pageNumber', params.pageNumber.toString())
      .set('pageSize', params.pageSize.toString());

    if (params.sortBy) {
      httpParams = httpParams.set('sortBy', params.sortBy);
    }

    if (params.sortDirection) {
      httpParams = httpParams.set('sortDirection', params.sortDirection);
    }

    if (params.searchTerm) {
      httpParams = httpParams.set('searchTerm', params.searchTerm);
    }

    return this.http.get<any>(`${this.apiUrl}/paged`, { params: httpParams }).pipe(
      map(response => {
        const perfiles = response?.data?.map((data: any) => this.mapToPerfil(data)) || [];

        const pagedResult: PagedResult<Perfil> = {
          data: perfiles,
          totalCount: response?.totalCount || 0,
          pageNumber: response?.pageNumber || params.pageNumber,
          pageSize: response?.pageSize || params.pageSize,
          totalPages: response?.totalPages || 0,
          hasPrevious: response?.hasPrevious || false,
          hasNext: response?.hasNext || false
        };

        return pagedResult;
      }),
      tap(pagedResult => {
        // Actualizar signals para mantener compatibilidad
        this.pagedResult.set(pagedResult);
        this.loading.set(false);
      }),
      catchError(err => {
        console.error('Error al obtener perfiles paginados:', err);
        this.error.set(err.message || 'Error al cargar perfiles');
        this.pagedResult.set(null);
        this.loading.set(false);
        return of({
          data: [],
          totalCount: 0,
          pageNumber: params.pageNumber,
          pageSize: params.pageSize,
          totalPages: 0,
          hasPrevious: false,
          hasNext: false
        });
      })
    );
  }
}
