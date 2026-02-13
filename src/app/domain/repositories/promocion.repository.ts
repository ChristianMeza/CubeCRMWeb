import { Signal } from '@angular/core';
import { Promocion } from '../entities/promocion.entity';

export interface CreatePromocionDto {
  nombre: string;
  activo: boolean;
}

export abstract class PromocionRepository {
  abstract promociones: Signal<Promocion[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getPromociones(): Promise<void>;
  abstract createPromocion(dto: CreatePromocionDto): Promise<void>;
  abstract togglePromocionStatus(promocionID: number, activo: boolean): Promise<void>;
}
