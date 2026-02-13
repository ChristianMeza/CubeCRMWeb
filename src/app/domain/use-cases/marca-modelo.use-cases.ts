import { Injectable } from '@angular/core';
import { MarcaModeloRepository, CreateMarcaModeloDto } from '../repositories/marca-modelo.repository';

@Injectable({ providedIn: 'root' })
export class GetMarcasModelosUseCase {
  constructor(private marcaModeloRepository: MarcaModeloRepository) {}

  get marcasModelos() {
    return this.marcaModeloRepository.marcasModelos;
  }

  get loading() {
    return this.marcaModeloRepository.loading;
  }

  get error() {
    return this.marcaModeloRepository.error;
  }

  async execute(): Promise<void> {
    await this.marcaModeloRepository.getMarcasModelos();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateMarcaModeloUseCase {
  constructor(private marcaModeloRepository: MarcaModeloRepository) {}

  get loading() {
    return this.marcaModeloRepository.loading;
  }

  get error() {
    return this.marcaModeloRepository.error;
  }

  async execute(dto: CreateMarcaModeloDto): Promise<void> {
    await this.marcaModeloRepository.createMarcaModelo(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class ToggleMarcaModeloStatusUseCase {
  constructor(private marcaModeloRepository: MarcaModeloRepository) {}

  get loading() {
    return this.marcaModeloRepository.loading;
  }

  get error() {
    return this.marcaModeloRepository.error;
  }

  async execute(marcaModeloID: number, activo: boolean): Promise<void> {
    await this.marcaModeloRepository.toggleMarcaModeloStatus(marcaModeloID, activo);
  }
}
