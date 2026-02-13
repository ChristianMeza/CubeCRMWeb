import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { CreateTipoVentaDto, TipoVentaRepository, UpdateTipoVentaDto } from '../../domain/repositories/tipo-venta.repository';
import { TipoVenta } from '../../domain/entities/tipo-venta.entity';

@Injectable({
  providedIn: 'root'
})
export class TipoVentaRepositoryImpl extends TipoVentaRepository {
  private readonly apiUrl = `${environment.apiUrl}/TipoVenta`;

  tiposVenta = signal<TipoVenta[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getTiposVenta(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const tiposVenta = response.map(item =>
        new TipoVenta(
          item.tipoVentaID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.tiposVenta.set(tiposVenta);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar los tipos de venta');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createTipoVenta(dto: CreateTipoVentaDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getTiposVenta();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear el tipo de venta');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async updateTipoVenta(dto: UpdateTipoVentaDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, dto)
      );

      // Actualizar localmente
      this.tiposVenta.update(tipos =>
        tipos.map(t =>
          t.tipoVentaID === dto.tipoVentaID
            ? new TipoVenta(
                t.tipoVentaID,
                dto.nombre,
                dto.activo,
                t.fechaCreacion
              )
            : t
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar el tipo de venta');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
