import { Signal } from '@angular/core';
import { Velocidad } from '../entities/velocidad.entity';

export interface CreateVelocidadDto {
  nombre: string;
  activo: boolean;
}

export abstract class VelocidadRepository {
  abstract velocidades: Signal<Velocidad[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getVelocidades(): Promise<void>;
  abstract createVelocidad(dto: CreateVelocidadDto): Promise<void>;
  abstract toggleVelocidadStatus(velocidadID: number, activo: boolean): Promise<void>;
}
