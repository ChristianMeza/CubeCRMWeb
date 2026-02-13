import { Injectable } from '@angular/core';
import { PerfilRepository } from '../repositories/perfil.repository';

@Injectable({ providedIn: 'root' })
export class GetPerfilesUseCase {
  constructor(private perfilRepository: PerfilRepository) {}

  async execute(): Promise<void> {
    await this.perfilRepository.getPerfiles();
  }
}
