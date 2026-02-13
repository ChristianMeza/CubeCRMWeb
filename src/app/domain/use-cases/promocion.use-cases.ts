import { Injectable } from '@angular/core';
import { PromocionRepository, CreatePromocionDto } from '../repositories/promocion.repository';

@Injectable({ providedIn: 'root' })
export class GetPromocionesUseCase {
  constructor(private promocionRepository: PromocionRepository) {}

  get promociones() {
    return this.promocionRepository.promociones;
  }

  get loading() {
    return this.promocionRepository.loading;
  }

  get error() {
    return this.promocionRepository.error;
  }

  async execute(): Promise<void> {
    await this.promocionRepository.getPromociones();
  }
}

@Injectable({ providedIn: 'root' })
export class CreatePromocionUseCase {
  constructor(private promocionRepository: PromocionRepository) {}

  get loading() {
    return this.promocionRepository.loading;
  }

  get error() {
    return this.promocionRepository.error;
  }

  async execute(dto: CreatePromocionDto): Promise<void> {
    await this.promocionRepository.createPromocion(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class TogglePromocionStatusUseCase {
  constructor(private promocionRepository: PromocionRepository) {}

  get loading() {
    return this.promocionRepository.loading;
  }

  get error() {
    return this.promocionRepository.error;
  }

  async execute(promocionID: number, activo: boolean): Promise<void> {
    await this.promocionRepository.togglePromocionStatus(promocionID, activo);
  }
}
