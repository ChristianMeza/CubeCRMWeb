import { Signal } from '@angular/core';
import { TipoVenta } from '../entities/tipo-venta.entity';

export interface CreateTipoVentaDto {
  nombre: string;
}

export interface UpdateTipoVentaDto {
  tipoVentaID: number;
  nombre: string;
  activo: boolean;
}

export abstract class TipoVentaRepository {
  abstract tiposVenta: Signal<TipoVenta[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getTiposVenta(): Promise<void>;
  abstract createTipoVenta(dto: CreateTipoVentaDto): Promise<void>;
  abstract updateTipoVenta(dto: UpdateTipoVentaDto): Promise<void>;
}
