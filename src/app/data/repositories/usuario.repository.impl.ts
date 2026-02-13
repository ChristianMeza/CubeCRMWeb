import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { UsuarioRepository } from '../../domain/repositories/usuario.repository';
import { Usuario } from '../../domain/entities/usuario.entity';
import { PagedResult } from '../../domain/models/paged-result.model';
import { QueryParameters } from '../../domain/models/query-parameters.model';

@Injectable({ providedIn: 'root' })
export class UsuarioRepositoryImpl extends UsuarioRepository {

  private readonly apiUrl = `${environment.apiUrl}/Usuario`;

  usuarios = signal<Usuario[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  pagedResult = signal<PagedResult<Usuario> | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  // =========================
  // GET ALL
  // =========================
  async getUsuarios(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.get<any[]>(this.apiUrl).toPromise();
      const usuarios = response?.map(data => this.mapToUsuario(data)) || [];
      this.usuarios.set(usuarios);
    } finally {
      this.loading.set(false);
    }
  }



  // =========================
  // GET BY ID
  // =========================
  async getUsuarioById(id: number): Promise<Usuario> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.get<any>(`${this.apiUrl}/${id}`).toPromise();
      return this.mapToUsuario(response);
    } finally {
      this.loading.set(false);
    }
  }

  // =========================
  // PAGED
  // =========================
  getUsuariosPaged(params: QueryParameters): Observable<PagedResult<Usuario>> {
    this.loading.set(true);
    this.error.set(null);

    let httpParams = new HttpParams()
      .set('pageNumber', params.pageNumber.toString())
      .set('pageSize', params.pageSize.toString());

    if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
    if (params.sortDirection) httpParams = httpParams.set('sortDirection', params.sortDirection);
    if (params.searchTerm) httpParams = httpParams.set('searchTerm', params.searchTerm);

    return this.http.get<any>(`${this.apiUrl}/paged`, { params: httpParams }).pipe(
      map(res => ({
        data: res.data.map((u: any) => this.mapToUsuario(u)),
        totalCount: res.totalCount,
        pageNumber: res.pageNumber,
        pageSize: res.pageSize,
        totalPages: res.totalPages,
        hasPrevious: res.hasPrevious,
        hasNext: res.hasNext
      })),
      tap(result => {
        this.pagedResult.set(result);
        this.loading.set(false);
      }),
      catchError(err => {
        this.error.set('Error al obtener usuarios');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }

  // =========================
  // CREATE ✅ FULL BACKEND
  // =========================
  async createUsuario(data: {
    rolID: number;
    nombreUsuario: string;
    nombres: string;
    apellidoPaterno: string;
    apellidoMaterno?: string | null;
    email: string;
    activo: boolean;
  }): Promise<Usuario> {

    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.post<any>(this.apiUrl, data).toPromise();

      return this.mapToUsuario(response);
    } finally {
      this.loading.set(false);
    }
  }

  // =========================
  // UPDATE
  // =========================
  async updateUsuario(idUsuario: number, data: Partial<Usuario>): Promise<Usuario> {
    this.loading.set(true);
    this.error.set(null);

  try {
    const response = await this.http.put<any>(this.apiUrl, data).toPromise();

    return this.mapToUsuario(response);
  } finally {
    this.loading.set(false);
  }
  }

  // =========================
  // UPDATE CONNECTION STATUS
  // =========================
  async updateConnectionStatus(
    idUsuario: number,
    data: { lastConnection: string; isLogged: boolean }
  ): Promise<void> {
    try {
      await this.http.patch<void>(
        `${this.apiUrl}/${idUsuario}/connection-status`,
        data
      ).toPromise();
    } catch (error) {
      console.error('Error al actualizar estado de conexión:', error);
    }
  }

  // =========================
  // MAPPER CENTRALIZADO 🔥
  // =========================
  private mapToUsuario(data: any): Usuario {
    return new Usuario(
      data.usuarioID,
      data.rolID,
      data.nombreUsuario,
      data.nombres,
      data.apellidoPaterno,
      data.apellidoMaterno ?? null,
      data.email,
      data.activo ?? true,
      new Date(data.fechaCreacion),
      data.usuarioCreacion ?? 'SYSTEM',
      data.isLogged ?? false,
      data.lastConnection ?? null
    );
  }
}
