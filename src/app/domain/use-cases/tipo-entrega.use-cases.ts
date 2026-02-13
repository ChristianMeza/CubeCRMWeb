import { Injectable } from '@angular/core';
import { CreateTipoEntregaDto, TipoEntregaRepository, UpdateTipoEntregaDto } from '../repositories/tipo-entrega.repository';

@Injectable({ providedIn: 'root' })
export class GetTiposEntregaUseCase {
  constructor(private tipoEntregaRepository: TipoEntregaRepository) {}

  get tiposEntrega() {
    return this.tipoEntregaRepository.tiposEntrega;
  }

  get loading() {
    return this.tipoEntregaRepository.loading;
  }

  get error() {
    return this.tipoEntregaRepository.error;
  }

  async execute(): Promise<void> {
    await this.tipoEntregaRepository.getTiposEntrega();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateTipoEntregaUseCase {
  constructor(private tipoEntregaRepository: TipoEntregaRepository) {}

  get loading() {
    return this.tipoEntregaRepository.loading;
  }

  get error() {
    return this.tipoEntregaRepository.error;
  }

  async execute(dto: CreateTipoEntregaDto): Promise<void> {
    await this.tipoEntregaRepository.createTipoEntrega(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class UpdateTipoEntregaUseCase {
  constructor(private tipoEntregaRepository: TipoEntregaRepository) {}

  get loading() {
    return this.tipoEntregaRepository.loading;
  }

  get error() {
    return this.tipoEntregaRepository.error;
  }

  async execute(dto: UpdateTipoEntregaDto): Promise<void> {
    await this.tipoEntregaRepository.updateTipoEntrega(dto);
  }
}
