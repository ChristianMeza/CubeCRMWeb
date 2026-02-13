import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { RegistroVentaRepository, CreateRegistroVentaDto } from '../../domain/repositories/registro-venta.repository';
import { RegistroVenta } from '../../domain/entities/registro-venta.entity';
import { PagedResult } from '../../domain/models/paged-result.model';
import { QueryParameters } from '../../domain/models/query-parameters.model';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistroVentaRepositoryImpl extends RegistroVentaRepository {
  private readonly apiUrl = `${environment.apiUrl}/RegistrosVenta`;

  loading = signal(false);
  error = signal<string | null>(null);
  pagedResult = signal<PagedResult<RegistroVenta> | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async createRegistroVenta(dto: CreateRegistroVentaDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear el registro de venta');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  getRegistrosVentaPaged(params: QueryParameters): Observable<PagedResult<RegistroVenta>> {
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
        data: res.data,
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
        this.error.set('Error al obtener registros de venta');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }

  getRegistrosVentaByUsuarioPaged(usuarioID: number, params: QueryParameters): Observable<PagedResult<RegistroVenta>> {
    this.loading.set(true);
    this.error.set(null);

    let httpParams = new HttpParams()
      .set('pageNumber', params.pageNumber.toString())
      .set('pageSize', params.pageSize.toString());

    if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
    if (params.sortDirection) httpParams = httpParams.set('sortDirection', params.sortDirection);
    if (params.searchTerm) httpParams = httpParams.set('searchTerm', params.searchTerm);

    return this.http.get<any>(`${this.apiUrl}/usuario/${usuarioID}/paged`, { params: httpParams }).pipe(
      map(res => ({
        data: res.data,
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
        this.error.set('Error al obtener registros de venta del usuario');
        this.loading.set(false);
        return throwError(() => err);
      })
    );
  }
}
