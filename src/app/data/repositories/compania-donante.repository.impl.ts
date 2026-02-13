import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { CompaniaDonante } from '../../domain/entities/compania-donante.entity';
import { CompaniaDonanteRepository, CreateCompaniaDonanteDto, UpdateCompaniaDonanteDto } from '../../domain/repositories/compania-donante.repository';

@Injectable({
  providedIn: 'root'
})
export class CompaniaDonanteRepositoryImpl extends CompaniaDonanteRepository {
  private readonly apiUrl = `${environment.apiUrl}/CompaniaDonanta`;

  companiasDonantes = signal<CompaniaDonante[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getCompaniasDonantes(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const companiasDonantes = response.map(item =>
        new CompaniaDonante(
          item.companiaDonantaID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.companiasDonantes.set(companiasDonantes);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar las compañías donantes');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createCompaniaDonante(dto: CreateCompaniaDonanteDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getCompaniasDonantes();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear la compañía donante');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async updateCompaniaDonante(dto: UpdateCompaniaDonanteDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, dto)
      );

      // Actualizar localmente
      this.companiasDonantes.update(companias =>
        companias.map(c =>
          c.companiaDonantaID === dto.companiaDonantaID
            ? new CompaniaDonante(
                c.companiaDonantaID,
                dto.nombre,
                dto.activo,
                c.fechaCreacion
              )
            : c
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar la compañía donante');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
