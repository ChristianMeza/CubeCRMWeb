import { Injectable } from '@angular/core';
import { RegionesComunaRepository } from '../repositories/regiones-comuna.repository';

@Injectable({ providedIn: 'root' })
export class GetRegionComunaUseCase {
  constructor(private regionComunaRepository: RegionesComunaRepository) {}

  get regiones() {
    return this.regionComunaRepository.regiones;
  }

  get loading() {
    return this.regionComunaRepository.loading;
  }

  get error() {
    return this.regionComunaRepository.error;
  }

  async execute(): Promise<void> {
    await this.regionComunaRepository.getRegiones();
  }
}


@Injectable({ providedIn: 'root' })
export class ToggleRegionComunaStatusUseCase {
  constructor(private regionComunaRepository: RegionesComunaRepository) {}

  get loading() {
    return this.regionComunaRepository.loading;
  }

  get error() {
    return this.regionComunaRepository.error;
  }

  async execute(regionComunaID: number, activo: boolean): Promise<void> {
    await this.regionComunaRepository.toggleRegionStatus(regionComunaID, activo);
  }
}
