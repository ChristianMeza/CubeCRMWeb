import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { VelocidadRepository, CreateVelocidadDto } from '../../domain/repositories/velocidad.repository';
import { Velocidad } from '../../domain/entities/velocidad.entity';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VelocidadRepositoryImpl extends VelocidadRepository {
  private readonly apiUrl = `${environment.apiUrl}/Velocidades`;

  velocidades = signal<Velocidad[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getVelocidades(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const velocidades = response.map(item =>
        new Velocidad(
          item.velocidadID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.velocidades.set(velocidades);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar las velocidades');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createVelocidad(dto: CreateVelocidadDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getVelocidades();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear la velocidad');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async toggleVelocidadStatus(
    velocidadID: number,
    activo: boolean
  ): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, { velocidadID, activo })
      );

      // Actualizar localmente
      this.velocidades.update(velocidades =>
        velocidades.map(v =>
          v.velocidadID === velocidadID
            ? new Velocidad(
                v.velocidadID,
                v.nombre,
                activo,
                v.fechaCreacion
              )
            : v
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar la velocidad');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
