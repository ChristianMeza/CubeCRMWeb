import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { QuienRecibe } from '../../domain/entities/quien-recibe.entity';
import { CreateQuienRecibeDto, QuienRecibeRepository, UpdateQuienRecibeDto } from '../../domain/repositories/quien-recibe.repository';

@Injectable({
  providedIn: 'root'
})
export class QuienRecibeRepositoryImpl extends QuienRecibeRepository {
  private readonly apiUrl = `${environment.apiUrl}/QuienRecibe`;

  tiposQuienRecibe = signal<QuienRecibe[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getTiposQuienRecibe(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const tiposQuienRecibe = response.map(item =>
        new QuienRecibe(
          item.quienRecibeID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.tiposQuienRecibe.set(tiposQuienRecibe);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar los tipos de quien recibe');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createQuienRecibe(dto: CreateQuienRecibeDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getTiposQuienRecibe();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear el tipo de quien recibe');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async updateQuienRecibe(dto: UpdateQuienRecibeDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, dto)
      );

      // Actualizar localmente
      this.tiposQuienRecibe.update(tipos =>
        tipos.map(t =>
          t.quienRecibeID === dto.quienRecibeID
            ? new QuienRecibe(
                t.quienRecibeID,
                dto.nombre,
                dto.activo,
                t.fechaCreacion
              )
            : t
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar el tipo de quien recibe');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
