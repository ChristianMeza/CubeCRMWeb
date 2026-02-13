import { Injectable } from '@angular/core';
import { CreateQuienRecibeDto, QuienRecibeRepository, UpdateQuienRecibeDto } from '../repositories/quien-recibe.repository';

@Injectable({ providedIn: 'root' })
export class GetTiposQuienRecibeUseCase {
  constructor(private quienRecibeRepository: QuienRecibeRepository) {}

  get tiposQuienRecibe() {
    return this.quienRecibeRepository.tiposQuienRecibe;
  }

  get loading() {
    return this.quienRecibeRepository.loading;
  }

  get error() {
    return this.quienRecibeRepository.error;
  }

  async execute(): Promise<void> {
    await this.quienRecibeRepository.getTiposQuienRecibe();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateQuienRecibeUseCase {
  constructor(private quienRecibeRepository: QuienRecibeRepository) {}

  get loading() {
    return this.quienRecibeRepository.loading;
  }

  get error() {
    return this.quienRecibeRepository.error;
  }

  async execute(dto: CreateQuienRecibeDto): Promise<void> {
    await this.quienRecibeRepository.createQuienRecibe(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class UpdateQuienRecibeUseCase {
  constructor(private quienRecibeRepository: QuienRecibeRepository) {}

  get loading() {
    return this.quienRecibeRepository.loading;
  }

  get error() {
    return this.quienRecibeRepository.error;
  }

  async execute(dto: UpdateQuienRecibeDto): Promise<void> {
    await this.quienRecibeRepository.updateQuienRecibe(dto);
  }
}
