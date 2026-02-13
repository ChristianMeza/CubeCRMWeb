import { Injectable } from '@angular/core';
import { TematicosRepository, CreateTematicoDto } from '../repositories/tematicos.repository';

@Injectable({ providedIn: 'root' })
export class GetTematicosUseCase {
  constructor(private tematicosRepository: TematicosRepository) {}

  get tematicos() {
    return this.tematicosRepository.tematicos;
  }

  get loading() {
    return this.tematicosRepository.loading;
  }

  get error() {
    return this.tematicosRepository.error;
  }

  async execute(): Promise<void> {
    await this.tematicosRepository.getTematicos();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateTematicoUseCase {
  constructor(private tematicosRepository: TematicosRepository) {}

  get loading() {
    return this.tematicosRepository.loading;
  }

  get error() {
    return this.tematicosRepository.error;
  }

  async execute(dto: CreateTematicoDto): Promise<void> {
    await this.tematicosRepository.createTematico(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class ToggleTematicoStatusUseCase {
  constructor(private tematicosRepository: TematicosRepository) {}

  get loading() {
    return this.tematicosRepository.loading;
  }

  get error() {
    return this.tematicosRepository.error;
  }

  async execute(tematicoID: number, activo: boolean): Promise<void> {
    await this.tematicosRepository.toggleTematicoStatus(tematicoID, activo);
  }
}
