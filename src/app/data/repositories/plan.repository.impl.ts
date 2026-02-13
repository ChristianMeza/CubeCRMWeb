import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { PlanRepository } from '../../domain/repositories/plan.repository';
import { Plan } from '../../domain/entities/plan.entity';

@Injectable({
  providedIn: 'root'
})
export class PlanRepositoryImpl extends PlanRepository {
  private readonly apiUrl = `${environment.apiUrl}/Planes`;

  planes = signal<Plan[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getPlanes(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const planes = response.map(item =>
        new Plan(
          item.planID,
          item.tipoLinea,
          item.planMovil,
          item.precioRegular,
          item.precioFinal,
          item.codigoDescuento,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.planes.set(planes);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar los planes');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
