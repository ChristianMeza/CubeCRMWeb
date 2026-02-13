import { Injectable } from '@angular/core';
import { CreateTipoVentaDto, TipoVentaRepository, UpdateTipoVentaDto } from '../repositories/tipo-venta.repository';

@Injectable({ providedIn: 'root' })
export class GetTiposVentaUseCase {
  constructor(private tipoVentaRepository: TipoVentaRepository) {}

  get tiposVenta() {
    return this.tipoVentaRepository.tiposVenta;
  }

  get loading() {
    return this.tipoVentaRepository.loading;
  }

  get error() {
    return this.tipoVentaRepository.error;
  }

  async execute(): Promise<void> {
    await this.tipoVentaRepository.getTiposVenta();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateTipoVentaUseCase {
  constructor(private tipoVentaRepository: TipoVentaRepository) {}

  get loading() {
    return this.tipoVentaRepository.loading;
  }

  get error() {
    return this.tipoVentaRepository.error;
  }

  async execute(dto: CreateTipoVentaDto): Promise<void> {
    await this.tipoVentaRepository.createTipoVenta(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class UpdateTipoVentaUseCase {
  constructor(private tipoVentaRepository: TipoVentaRepository) {}

  get loading() {
    return this.tipoVentaRepository.loading;
  }

  get error() {
    return this.tipoVentaRepository.error;
  }

  async execute(dto: UpdateTipoVentaDto): Promise<void> {
    await this.tipoVentaRepository.updateTipoVenta(dto);
  }
}
