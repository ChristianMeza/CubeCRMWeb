import { Signal } from '@angular/core';
import { QuienRecibe } from '../entities/quien-recibe.entity';

export interface CreateQuienRecibeDto {
  nombre: string;
}

export interface UpdateQuienRecibeDto {
  quienRecibeID: number;
  nombre: string;
  activo: boolean;
}

export abstract class QuienRecibeRepository {
  abstract tiposQuienRecibe: Signal<QuienRecibe[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getTiposQuienRecibe(): Promise<void>;
  abstract createQuienRecibe(dto: CreateQuienRecibeDto): Promise<void>;
  abstract updateQuienRecibe(dto: UpdateQuienRecibeDto): Promise<void>;
}
