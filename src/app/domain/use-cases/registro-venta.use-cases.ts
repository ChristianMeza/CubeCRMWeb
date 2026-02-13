import { Injectable } from '@angular/core';
import { RegistroVentaRepository, CreateRegistroVentaDto } from '../repositories/registro-venta.repository';

@Injectable({ providedIn: 'root' })
export class CreateRegistroVentaUseCase {
  constructor(private registroVentaRepository: RegistroVentaRepository) {}

  get loading() {
    return this.registroVentaRepository.loading;
  }

  get error() {
    return this.registroVentaRepository.error;
  }

  async execute(dto: CreateRegistroVentaDto): Promise<void> {
    await this.registroVentaRepository.createRegistroVenta(dto);
  }
}
