import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { CreateTipoEntregaDto, TipoEntregaRepository, UpdateTipoEntregaDto } from '../../domain/repositories/tipo-entrega.repository';
import { TipoEntrega } from '../../domain/entities/tipo-entrega.entity';

@Injectable({
  providedIn: 'root'
})
export class TipoEntregaRepositoryImpl extends TipoEntregaRepository {
  private readonly apiUrl = `${environment.apiUrl}/TipoEntrega`;

  tiposEntrega = signal<TipoEntrega[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getTiposEntrega(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const tiposEntrega = response.map(item =>
        new TipoEntrega(
          item.tipoEntregaID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.tiposEntrega.set(tiposEntrega);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar los tipos de entrega');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createTipoEntrega(dto: CreateTipoEntregaDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getTiposEntrega();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear el tipo de entrega');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async updateTipoEntrega(dto: UpdateTipoEntregaDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, dto)
      );

      // Actualizar localmente
      this.tiposEntrega.update(tipos =>
        tipos.map(t =>
          t.tipoEntregaID === dto.tipoEntregaID
            ? new TipoEntrega(
                t.tipoEntregaID,
                dto.nombre,
                dto.activo,
                t.fechaCreacion
              )
            : t
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar el tipo de entrega');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
