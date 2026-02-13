import { Injectable } from '@angular/core';
import { UsuarioTipificacionRepository } from '../repositories/usuario-tipificacion.repository';
import { UsuarioTipificacion } from '../entities/usuario-tipificacion.entity';

@Injectable({ providedIn: 'root' })
export class GetUsuarioTipificacionesByUsuarioCalendarioUseCase {
  constructor(private usuarioTipificacionRepository: UsuarioTipificacionRepository) {}

  execute(usuarioCalendarioID: number): Promise<void> {
    return this.usuarioTipificacionRepository.getByUsuarioCalendario(usuarioCalendarioID);
  }
}

@Injectable({ providedIn: 'root' })
export class CreateUsuarioTipificacionUseCase {
  constructor(private usuarioTipificacionRepository: UsuarioTipificacionRepository) {}

  execute(data: {
    usuarioCalendarioID: number;
    tipificacionCalendarioID: number;
    activo: boolean;
  }): Promise<UsuarioTipificacion> {
    return this.usuarioTipificacionRepository.create(data);
  }
}

@Injectable({ providedIn: 'root' })
export class UpdateUsuarioTipificacionUseCase {
  constructor(private usuarioTipificacionRepository: UsuarioTipificacionRepository) {}

  execute(
    usuarioTipificacionID: number,
    data: Partial<UsuarioTipificacion>
  ): Promise<UsuarioTipificacion> {
    return this.usuarioTipificacionRepository.update(usuarioTipificacionID, data);
  }
}
