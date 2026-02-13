import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MetodoValidacionRepository, CreateMetodoValidacionDto, UpdateMetodoValidacionDto } from '../../domain/repositories/metodo-validacion.repository';
import { MetodoValidacion } from '../../domain/entities/metodo-validacion.entity';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MetodoValidacionRepositoryImpl extends MetodoValidacionRepository {
  private readonly apiUrl = `${environment.apiUrl}/MetodoValidacion`;

  metodosValidacion = signal<MetodoValidacion[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getMetodosValidacion(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const metodosValidacion = response.map(item =>
        new MetodoValidacion(
          item.metodoValidacionID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.metodosValidacion.set(metodosValidacion);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar los métodos de validación');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createMetodoValidacion(dto: CreateMetodoValidacionDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getMetodosValidacion();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear el método de validación');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async updateMetodoValidacion(dto: UpdateMetodoValidacionDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, dto)
      );

      // Actualizar localmente
      this.metodosValidacion.update(metodos =>
        metodos.map(m =>
          m.metodoValidacionID === dto.metodoValidacionID
            ? new MetodoValidacion(
                m.metodoValidacionID,
                dto.nombre,
                dto.activo,
                m.fechaCreacion
              )
            : m
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar el método de validación');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
