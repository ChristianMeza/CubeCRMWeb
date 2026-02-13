import { Signal } from '@angular/core';
import { TipoEntrega } from '../entities/tipo-entrega.entity';

export interface CreateTipoEntregaDto {
  nombre: string;
}

export interface UpdateTipoEntregaDto {
  tipoEntregaID: number;
  nombre: string;
  activo: boolean;
}

export abstract class TipoEntregaRepository {
  abstract tiposEntrega: Signal<TipoEntrega[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getTiposEntrega(): Promise<void>;
  abstract createTipoEntrega(dto: CreateTipoEntregaDto): Promise<void>;
  abstract updateTipoEntrega(dto: UpdateTipoEntregaDto): Promise<void>;
}
