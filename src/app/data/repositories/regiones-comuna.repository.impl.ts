import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { RegionesComunaRepository } from '../../domain/repositories/regiones-comuna.repository';
import { RegionesComuna } from '../../domain/entities/regiones-comuna.entity';

@Injectable({
  providedIn: 'root'
})
export class RegionesComunaRepositoryImpl extends RegionesComunaRepository {
  private readonly apiUrl = `${environment.apiUrl}/RegionComuna`;
  regiones = signal<RegionesComuna[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  constructor(private http: HttpClient) {
    super();
  }
  async getRegiones(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const regiones = response.map(item =>
        new RegionesComuna(
          item.regionComunaID,
          item.region,
          item.comuna,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );
      this.regiones.set(regiones);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar las regiones y comunas');
    } finally {
      this.loading.set(false);
    }
  }

  async toggleRegionStatus(
    regionComunaID: number,
    activo: boolean
  ): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, { regionComunaID, activo })
      );

      // Actualizar localmente
      this.regiones.update(regiones =>
        regiones.map(r =>
          r.regionComunaID === regionComunaID
            ? new RegionesComuna(
                r.regionComunaID,
                r.region,
                r.comuna,
                activo,
                r.fechaCreacion
              )
            : r
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar la región');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
