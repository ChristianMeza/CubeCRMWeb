import { Injectable } from '@angular/core';
import { MixProductoRepository, CreateMixProductoDto } from '../repositories/mix-producto.repository';

@Injectable({ providedIn: 'root' })
export class GetProductosUseCase {
  constructor(private productoRepository: MixProductoRepository) {}

  get productos() {
    return this.productoRepository.productos;
  }

  get loading() {
    return this.productoRepository.loading;
  }

  get error() {
    return this.productoRepository.error;
  }

  async execute(): Promise<void> {
    await this.productoRepository.getProductos();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateProductoUseCase {
  constructor(private productoRepository: MixProductoRepository) {}

  get loading() {
    return this.productoRepository.loading;
  }

  get error() {
    return this.productoRepository.error;
  }

  async execute(dto: CreateMixProductoDto): Promise<void> {
    await this.productoRepository.createProducto(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class ToggleProductoStatusUseCase {
  constructor(private productoRepository: MixProductoRepository) {}

  get loading() {
    return this.productoRepository.loading;
  }

  get error() {
    return this.productoRepository.error;
  }

  async execute(mixProductoID: number, activo: boolean): Promise<void> {
    await this.productoRepository.toggleProductoStatus(mixProductoID, activo);
  }
}
