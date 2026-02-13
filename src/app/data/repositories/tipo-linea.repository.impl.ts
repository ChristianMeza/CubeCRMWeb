import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { CreateTipoLineaDto, TipoLineaRepository, UpdateTipoLineaDto } from '../../domain/repositories/tipo-linea.repository';
import { TipoLinea } from '../../domain/entities/tipo-linea.entity';

@Injectable({
  providedIn: 'root'
})
export class TipoLineaRepositoryImpl extends TipoLineaRepository {
  private readonly apiUrl = `${environment.apiUrl}/TipoLinea`;

  tiposLinea = signal<TipoLinea[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getTiposLinea(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const tiposLinea = response.map(item =>
        new TipoLinea(
          item.tipoLineaID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.tiposLinea.set(tiposLinea);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar los tipos de línea');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createTipoLinea(dto: CreateTipoLineaDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getTiposLinea();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear el tipo de línea');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async updateTipoLinea(dto: UpdateTipoLineaDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, dto)
      );

      // Actualizar localmente
      this.tiposLinea.update(tipos =>
        tipos.map(t =>
          t.tipoLineaID === dto.tipoLineaID
            ? new TipoLinea(
                t.tipoLineaID,
                dto.nombre,
                dto.activo,
                t.fechaCreacion
              )
            : t
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar el tipo de línea');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
