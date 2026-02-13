import { Injectable } from '@angular/core';
import { PlanRepository } from '../repositories/plan.repository';

@Injectable({ providedIn: 'root' })
export class GetPlanesUseCase {
  constructor(private planRepository: PlanRepository) {}

  get planes() {
    return this.planRepository.planes;
  }

  get loading() {
    return this.planRepository.loading;
  }

  get error() {
    return this.planRepository.error;
  }

  async execute(): Promise<void> {
    await this.planRepository.getPlanes();
  }
}
