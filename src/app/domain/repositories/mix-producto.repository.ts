import { Signal } from '@angular/core';
import { MixProducto } from '../entities/mix-producto.entity';

export interface CreateMixProductoDto {
  nombre: string;
  activo: boolean;
}

export abstract class MixProductoRepository {
  abstract productos: Signal<MixProducto[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getProductos(): Promise<void>;
  abstract createProducto(dto: CreateMixProductoDto): Promise<void>;
  abstract toggleProductoStatus(mixProductoID: number, activo: boolean): Promise<void>;
}
