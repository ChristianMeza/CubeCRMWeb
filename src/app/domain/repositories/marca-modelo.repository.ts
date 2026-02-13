import { Signal } from '@angular/core';
import { MarcaModelo } from '../entities/marca-modelo.entity';

export interface CreateMarcaModeloDto {
  marca: string;
  modelo: string;
  activo: boolean;
}

export abstract class MarcaModeloRepository {
  abstract marcasModelos: Signal<MarcaModelo[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getMarcasModelos(): Promise<void>;
  abstract createMarcaModelo(dto: CreateMarcaModeloDto): Promise<void>;
  abstract toggleMarcaModeloStatus(marcaModeloID: number, activo: boolean): Promise<void>;
}
