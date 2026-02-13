import { Signal } from '@angular/core';
import { Tematico } from '../entities/Tematico.entity';

export interface CreateTematicoDto {
  resultado: string;
  motivo: string;
  activo: boolean;
}

export abstract class TematicosRepository {
  abstract tematicos: Signal<Tematico[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getTematicos(): Promise<void>;
  abstract createTematico(dto: CreateTematicoDto): Promise<void>;
  abstract toggleTematicoStatus(tematicoID: number, activo: boolean): Promise<void>;
}
