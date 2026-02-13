import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PromocionRepository, CreatePromocionDto } from '../../domain/repositories/promocion.repository';
import { Promocion } from '../../domain/entities/promocion.entity';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PromocionRepositoryImpl extends PromocionRepository {
  private readonly apiUrl = `${environment.apiUrl}/Promociones`;

  promociones = signal<Promocion[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getPromociones(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const promociones = response.map(item =>
        new Promocion(
          item.promocionID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.promociones.set(promociones);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar las promociones');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createPromocion(dto: CreatePromocionDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getPromociones();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear la promoción');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async togglePromocionStatus(
    promocionID: number,
    activo: boolean
  ): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, { promocionID, activo })
      );

      // Actualizar localmente
      this.promociones.update(promociones =>
        promociones.map(p =>
          p.promocionID === promocionID
            ? new Promocion(
                p.promocionID,
                p.nombre,
                activo,
                p.fechaCreacion
              )
            : p
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar la promoción');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
