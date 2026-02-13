import { Signal } from '@angular/core';
import { CompaniaDonante } from '../entities/compania-donante.entity';

export interface CreateCompaniaDonanteDto {
  nombre: string;
}

export interface UpdateCompaniaDonanteDto {
  companiaDonantaID: number;
  nombre: string;
  activo: boolean;
}

export abstract class CompaniaDonanteRepository {
  abstract companiasDonantes: Signal<CompaniaDonante[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getCompaniasDonantes(): Promise<void>;
  abstract createCompaniaDonante(dto: CreateCompaniaDonanteDto): Promise<void>;
  abstract updateCompaniaDonante(dto: UpdateCompaniaDonanteDto): Promise<void>;
}
