import { Signal } from '@angular/core';
import { TipoLinea } from '../entities/tipo-linea.entity';

export interface CreateTipoLineaDto {
  nombre: string;
}

export interface UpdateTipoLineaDto {
  tipoLineaID: number;
  nombre: string;
  activo: boolean;
}

export abstract class TipoLineaRepository {
  abstract tiposLinea: Signal<TipoLinea[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getTiposLinea(): Promise<void>;
  abstract createTipoLinea(dto: CreateTipoLineaDto): Promise<void>;
  abstract updateTipoLinea(dto: UpdateTipoLineaDto): Promise<void>;
}
