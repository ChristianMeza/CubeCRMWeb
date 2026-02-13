import { Injectable } from '@angular/core';
import { CreateTipoLineaDto, TipoLineaRepository, UpdateTipoLineaDto } from '../repositories/tipo-linea.repository';

@Injectable({ providedIn: 'root' })
export class GetTiposLineaUseCase {
  constructor(private tipoLineaRepository: TipoLineaRepository) {}

  get tiposLinea() {
    return this.tipoLineaRepository.tiposLinea;
  }

  get loading() {
    return this.tipoLineaRepository.loading;
  }

  get error() {
    return this.tipoLineaRepository.error;
  }

  async execute(): Promise<void> {
    await this.tipoLineaRepository.getTiposLinea();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateTipoLineaUseCase {
  constructor(private tipoLineaRepository: TipoLineaRepository) {}

  get loading() {
    return this.tipoLineaRepository.loading;
  }

  get error() {
    return this.tipoLineaRepository.error;
  }

  async execute(dto: CreateTipoLineaDto): Promise<void> {
    await this.tipoLineaRepository.createTipoLinea(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class UpdateTipoLineaUseCase {
  constructor(private tipoLineaRepository: TipoLineaRepository) {}

  get loading() {
    return this.tipoLineaRepository.loading;
  }

  get error() {
    return this.tipoLineaRepository.error;
  }

  async execute(dto: UpdateTipoLineaDto): Promise<void> {
    await this.tipoLineaRepository.updateTipoLinea(dto);
  }
}
