import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MixProductoRepository, CreateMixProductoDto } from '../../domain/repositories/mix-producto.repository';
import { MixProducto } from '../../domain/entities/mix-producto.entity';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MixProductoRepositoryImpl extends MixProductoRepository {
  private readonly apiUrl = `${environment.apiUrl}/MixProducto`;

  productos = signal<MixProducto[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    super();
  }

  async getProductos(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(
        this.http.get<any[]>(this.apiUrl)
      );

      const productos = response.map(item =>
        new MixProducto(
          item.mixProductoID,
          item.nombre,
          item.activo,
          new Date(item.fechaCreacion)
        )
      );

      this.productos.set(productos);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar los productos');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async createProducto(dto: CreateMixProductoDto): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, dto)
      );

      await this.getProductos();
    } catch (err: any) {
      this.error.set(err.message || 'Error al crear el producto');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async toggleProductoStatus(
    mixProductoID: number,
    activo: boolean
  ): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      await firstValueFrom(
        this.http.put(this.apiUrl, { mixProductoID, activo })
      );

      // Actualizar localmente
      this.productos.update(productos =>
        productos.map(p =>
          p.mixProductoID === mixProductoID
            ? new MixProducto(
                p.mixProductoID,
                p.nombre,
                activo,
                p.fechaCreacion
              )
            : p
        )
      );
    } catch (err: any) {
      this.error.set(err.message || 'Error al actualizar el producto');
      throw err;
    } finally {
      this.loading.set(false);
    }
  }
}
