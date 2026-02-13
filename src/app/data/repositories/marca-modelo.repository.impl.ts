import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MarcaModeloRepository, CreateMarcaModeloDto } from '../../domain/repositories/marca-modelo.repository';
import { MarcaModelo } from '../../domain/entities/marca-modelo.entity';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MarcaModeloRepositoryImpl extends MarcaModeloRepository {
  private readonly apiUrl = `${environment.apiUrl}/MarcaModelo`;

  marcasModelos = signal<MarcaModelo[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getMarcasModelos(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const marcasModelos = response.map(item =>
        new MarcaModelo(
          item.marcaModeloID,
          item.marca,
          item.modelo,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.marcasModelos.set(marcasModelos);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar las marcas y modelos');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createMarcaModelo(dto: CreateMarcaModeloDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getMarcasModelos();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear la marca y modelo');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async toggleMarcaModeloStatus(
    marcaModeloID: number,
    activo: boolean
  ): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, { marcaModeloID, activo })
      );

      // Actualizar localmente
      this.marcasModelos.update(marcasModelos =>
        marcasModelos.map(m =>
          m.marcaModeloID === marcaModeloID
            ? new MarcaModelo(
                m.marcaModeloID,
                m.marca,
                m.modelo,
                activo,
                m.fechaCreacion
              )
            : m
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar la marca y modelo');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
