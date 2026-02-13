import { Injectable } from '@angular/core';
import { MetodoValidacionRepository, CreateMetodoValidacionDto, UpdateMetodoValidacionDto } from '../repositories/metodo-validacion.repository';

@Injectable({ providedIn: 'root' })
export class GetMetodosValidacionUseCase {
  constructor(private metodoValidacionRepository: MetodoValidacionRepository) {}

  get metodosValidacion() {
    return this.metodoValidacionRepository.metodosValidacion;
  }

  get loading() {
    return this.metodoValidacionRepository.loading;
  }

  get error() {
    return this.metodoValidacionRepository.error;
  }

  async execute(): Promise<void> {
    await this.metodoValidacionRepository.getMetodosValidacion();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateMetodoValidacionUseCase {
  constructor(private metodoValidacionRepository: MetodoValidacionRepository) {}

  get loading() {
    return this.metodoValidacionRepository.loading;
  }

  get error() {
    return this.metodoValidacionRepository.error;
  }

  async execute(dto: CreateMetodoValidacionDto): Promise<void> {
    await this.metodoValidacionRepository.createMetodoValidacion(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class UpdateMetodoValidacionUseCase {
  constructor(private metodoValidacionRepository: MetodoValidacionRepository) {}

  get loading() {
    return this.metodoValidacionRepository.loading;
  }

  get error() {
    return this.metodoValidacionRepository.error;
  }

  async execute(dto: UpdateMetodoValidacionDto): Promise<void> {
    await this.metodoValidacionRepository.updateMetodoValidacion(dto);
  }
}
