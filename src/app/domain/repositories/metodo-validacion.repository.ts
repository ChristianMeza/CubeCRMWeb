import { Signal } from '@angular/core';
import { MetodoValidacion } from '../entities/metodo-validacion.entity';

export interface CreateMetodoValidacionDto {
  nombre: string;
}

export interface UpdateMetodoValidacionDto {
  metodoValidacionID: number;
  nombre: string;
  activo: boolean;
}

export abstract class MetodoValidacionRepository {
  abstract metodosValidacion: Signal<MetodoValidacion[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getMetodosValidacion(): Promise<void>;
  abstract createMetodoValidacion(dto: CreateMetodoValidacionDto): Promise<void>;
  abstract updateMetodoValidacion(dto: UpdateMetodoValidacionDto): Promise<void>;
}
