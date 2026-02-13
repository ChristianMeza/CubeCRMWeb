import { Injectable } from '@angular/core';
import { CompaniaDonanteRepository, CreateCompaniaDonanteDto, UpdateCompaniaDonanteDto } from '../repositories/compania-donante.repository';

@Injectable({ providedIn: 'root' })
export class GetCompaniaDonanteUseCase {
  constructor(private companiaDonanteRepository: CompaniaDonanteRepository) {}

  get companiasDonantes() {
    return this.companiaDonanteRepository.companiasDonantes;
  }

  get loading() {
    return this.companiaDonanteRepository.loading;
  }

  get error() {
    return this.companiaDonanteRepository.error;
  }

  async execute(): Promise<void> {
    await this.companiaDonanteRepository.getCompaniasDonantes();
  }
}

@Injectable({ providedIn: 'root' })
export class CreateCompaniaDonanteUseCase {
  constructor(private companiaDonanteRepository: CompaniaDonanteRepository) {}

  get loading() {
    return this.companiaDonanteRepository.loading;
  }

  get error() {
    return this.companiaDonanteRepository.error;
  }

  async execute(dto: CreateCompaniaDonanteDto): Promise<void> {
    await this.companiaDonanteRepository.createCompaniaDonante(dto);
  }
}

@Injectable({ providedIn: 'root' })
export class UpdateCompaniaDonanteUseCase {
  constructor(private companiaDonanteRepository: CompaniaDonanteRepository) {}

  get loading() {
    return this.companiaDonanteRepository.loading;
  }

  get error() {
    return this.companiaDonanteRepository.error;
  }

  async execute(dto: UpdateCompaniaDonanteDto): Promise<void> {
    await this.companiaDonanteRepository.updateCompaniaDonante(dto);
  }
}
