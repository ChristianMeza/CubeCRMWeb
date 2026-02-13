import { Injectable } from '@angular/core';
import { VelocidadRepository, CreateVelocidadDto } from '../repositories/velocidad.repository';

@Injectable({ providedIn: 'root' })
export class GetVelocidadesUseCase {
  constructor(private velocidadRepository: VelocidadRepository) {}

  get velocidades() {
    return this.velocidadRepository.velocidades;
  }

  get loading() {
    return this.velocidadRepository.loading;
  }

  get error() {
    return this.velocidadRepository.error;
  }

  async execute(): Promise<void> {
    await this.velocidadRepository.getVelocidades();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateVelocidadUseCase {
  constructor(private velocidadRepository: VelocidadRepository) {}

  get loading() {
    return this.velocidadRepository.loading;
  }

  get error() {
    return this.velocidadRepository.error;
  }

  async execute(dto: CreateVelocidadDto): Promise<void> {
    await this.velocidadRepository.createVelocidad(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class ToggleVelocidadStatusUseCase {
  constructor(private velocidadRepository: VelocidadRepository) {}

  get loading() {
    return this.velocidadRepository.loading;
  }

  get error() {
    return this.velocidadRepository.error;
  }

  async execute(velocidadID: number, activo: boolean): Promise<void> {
    await this.velocidadRepository.toggleVelocidadStatus(velocidadID, activo);
  }
}
