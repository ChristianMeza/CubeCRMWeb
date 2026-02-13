import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TematicosRepository, CreateTematicoDto } from '../../domain/repositories/tematicos.repository';
import { Tematico } from '../../domain/entities/Tematico.entity';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TematicosRepositoryImpl extends TematicosRepository {
  private readonly apiUrl = `${environment.apiUrl}/Tematico`;

  tematicos = signal<Tematico[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getTematicos(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const tematicos = response.map(item =>
        new Tematico(
          item.tematicoID,
          item.resultado,
          item.motivo,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.tematicos.set(tematicos);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar los temáticos');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createTematico(dto: CreateTematicoDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getTematicos();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear el temático');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async toggleTematicoStatus(
    tematicoID: number,
    activo: boolean
  ): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, { tematicoID, activo })
      );

      // Actualizar localmente
      this.tematicos.update(tematicos =>
        tematicos.map(t =>
          t.tematicoID === tematicoID
            ? new Tematico(
                t.tematicoID,
                t.resultado,
                t.motivo,
                activo,
                t.fechaCreacion
              )
            : t
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar el temático');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
