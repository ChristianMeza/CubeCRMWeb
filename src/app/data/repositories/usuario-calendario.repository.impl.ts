import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { UsuarioCalendarioRepository } from '../../domain/repositories/usuario-calendario.repository';
import { UsuarioCalendario } from '../../domain/entities/usuario-calendario.entity';

@Injectable({ providedIn: 'root' })
export class UsuarioCalendarioRepositoryImpl extends UsuarioCalendarioRepository {
  private readonly apiUrl = `${environment.apiUrl}/UsuarioCalendario`;

  usuariosCalendario = signal<UsuarioCalendario[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getUsuariosCalendario(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.get<any[]>(this.apiUrl).toPromise();
      const assignments = response?.map(data => this.mapToUsuarioCalendario(data)) || [];
      this.usuariosCalendario.set(assignments);
    } catch (err) {
      this.error.set('Error al cargar asignaciones');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createUsuarioCalendario(data: {
    usuarioID: number;
    calendarioID: number;
    activo: boolean;
  }): Promise<UsuarioCalendario> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.post<any>(this.apiUrl, data).toPromise();
      const newAssignment = this.mapToUsuarioCalendario(response);

      this.usuariosCalendario.update(current => [...current, newAssignment]);

      return newAssignment;
    } catch (err) {
      this.error.set('Error al crear asignación');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async updateUsuarioCalendario(
    usuarioCalendarioID: number,
    data: Partial<UsuarioCalendario>
  ): Promise<UsuarioCalendario> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http.put<any>(this.apiUrl, {
        usuarioCalendarioID,
        ...data
      }).toPromise();

      const updatedAssignment = this.mapToUsuarioCalendario(response);

      this.usuariosCalendario.update(current =>
        current.map(a => a.usuarioCalendarioID === usuarioCalendarioID ? updatedAssignment : a)
      );

      return updatedAssignment;
    } catch (err) {
      this.error.set('Error al actualizar asignación');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  private mapToUsuarioCalendario(data: any): UsuarioCalendario {
    return new UsuarioCalendario(
      data.usuarioCalendarioID,
      data.usuarioID,
      data.calendarioID,
      data.activo ?? true,
      new Date(data.fechaAsignacion)
    );
  }
}
