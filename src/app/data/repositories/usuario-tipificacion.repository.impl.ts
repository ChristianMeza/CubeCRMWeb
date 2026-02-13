import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { UsuarioTipificacionRepository } from '../../domain/repositories/usuario-tipificacion.repository';
import { UsuarioTipificacion } from '../../domain/entities/usuario-tipificacion.entity';

@Injectable({ providedIn: 'root' })
export class UsuarioTipificacionRepositoryImpl extends UsuarioTipificacionRepository {
  private readonly apiUrl = `${environment.apiUrl}/UsuarioTipificacion`;

  usuariosTipificacion = signal<UsuarioTipificacion[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getByUsuarioCalendario(usuarioCalendarioID: number): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http
        .get<any[]>(`${this.apiUrl}/usuario-calendario/${usuarioCalendarioID}`)
        .toPromise();
      const tipificaciones = response?.map(data => this.mapToUsuarioTipificacion(data)) || [];
      this.usuariosTipificacion.set(tipificaciones);
    } catch (err) {
      this.error.set('Error al cargar tipificaciones del usuario');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async create(data: {
    usuarioCalendarioID: number;
    tipificacionCalendarioID: number;
    activo: boolean;
  }): Promise<UsuarioTipificacion> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.post<any>(this.apiUrl, data).toPromise();
      const newTipificacion = this.mapToUsuarioTipificacion(response);

      this.usuariosTipificacion.update(current => [...current, newTipificacion]);

      return newTipificacion;
    } catch (err) {
      this.error.set('Error al crear tipificación de usuario');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async update(
    usuarioTipificacionID: number,
    data: Partial<UsuarioTipificacion>
  ): Promise<UsuarioTipificacion> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.put<any>(this.apiUrl, {
        usuarioTipificacionID,
        ...data
      }).toPromise();

      const updatedTipificacion = this.mapToUsuarioTipificacion(response);

      this.usuariosTipificacion.update(current =>
        current.map(t => t.usuarioTipificacionID === usuarioTipificacionID ? updatedTipificacion : t)
      );

      return updatedTipificacion;
    } catch (err) {
      this.error.set('Error al actualizar tipificación de usuario');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  private mapToUsuarioTipificacion(data: any): UsuarioTipificacion {
    return {
      usuarioTipificacionID: data.usuarioTipificacionID,
      usuarioCalendarioID: data.usuarioCalendarioID,
      tipificacionCalendarioID: data.tipificacionCalendarioID,
      activo: data.activo ?? true
    };
  }
}
