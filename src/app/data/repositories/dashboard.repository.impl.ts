import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { DashboardRepository } from '../../domain/repositories/dashboard.repository';
import { DashboardStats, DashboardFiltros } from '../../domain/models/dashboard-stats.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardRepositoryImpl extends DashboardRepository {
  private readonly apiUrl = `${environment.apiUrl}/Dashboard`;

  loading = signal(false);
  error = signal<string | null>(null);
  stats = signal<DashboardStats | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  private buildParams(filtros: DashboardFiltros): HttpParams {
    let params = new HttpParams()
      .set('tipoFiltro', filtros.tipoFiltro)
      .set('anio', filtros.anio.toString());

    if (filtros.mes !== undefined && filtros.mes !== null) {
      params = params.set('mes', filtros.mes.toString());
    }
    if (filtros.semana !== undefined && filtros.semana !== null) {
      params = params.set('semana', filtros.semana.toString());
    }
    if (filtros.dia !== undefined && filtros.dia !== null) {
      params = params.set('dia', filtros.dia.toString());
    }
    if (filtros.ejecutivoId !== undefined && filtros.ejecutivoId !== null) {
      params = params.set('ejecutivoId', filtros.ejecutivoId.toString());
    }

    return params;
  }

  getDashboardStats(filtros: DashboardFiltros): Observable<DashboardStats> {
    this.loading.set(true);
    this.error.set(null);

    const params = this.buildParams(filtros);

    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`, { params }).pipe(
      map(result => {
        this.stats.set(result);
        this.loading.set(false);
        return result;
      }),
      catchError(err => {
        console.error('Error al obtener estadísticas del dashboard:', err);
        this.error.set('Error al cargar las estadísticas');
        this.loading.set(false);
        return of(this.getEmptyStats(filtros));
      })
    );
  }

  getDashboardStatsByUsuario(usuarioID: number, filtros: DashboardFiltros): Observable<DashboardStats> {
    this.loading.set(true);
    this.error.set(null);

    const params = this.buildParams(filtros);

    return this.http.get<DashboardStats>(`${this.apiUrl}/stats/usuario/${usuarioID}`, { params }).pipe(
      map(result => {
        this.stats.set(result);
        this.loading.set(false);
        return result;
      }),
      catchError(err => {
        console.error('Error al obtener estadísticas del usuario:', err);
        this.error.set('Error al cargar las estadísticas del usuario');
        this.loading.set(false);
        return of(this.getEmptyStats(filtros));
      })
    );
  }

  private getEmptyStats(filtros: DashboardFiltros): DashboardStats {
    return {
      filtros: filtros,
      totalVentas: 0,
      periodoVentas: '-',
      tiempoPromedioGestion: 0,
      ejecutivosLogueados: 0,
      cantidadPortas: 0,
      cantidadAltas: 0,
      biometriaOnline: 0,
      biometriaCalle: 0,
      totalGestiones: 0,
      contactosEfectivos: 0,
      contactosNoEfectivos: 0,
      noContactos: 0,
      tasaConversion: 0,
      tasaContactabilidad: 0,
      ventasPortabilidad: 0,
      ventasRecambio: 0,
      ventasCaptaFija: 0,
      productoEstrella: 'portabilidad',
      gestionesPorHora: 0,
      tiempoHastaVenta: 0,
      ratioIntentosExito: 0,
      mejorHorarioContacto: '-',
      ventasPorPeriodo: [],
      ventasPorDiaProducto: [],
      ventasPorProducto: [],
      ventasPorTipo: [],
      ventasPorCompania: [],
      topEjecutivos: [],
      distribucionResultados: [],
      matrizProductoResultado: [],
      funnelConversion: [],
      motivosRechazo: [],
      ventasPorRegion: [],
      tendenciaConversion: [],
      portabilidadPorCompania: []
    };
  }
}
