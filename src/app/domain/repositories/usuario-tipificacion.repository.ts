import { Signal } from '@angular/core';
import { UsuarioTipificacion } from '../entities/usuario-tipificacion.entity';

export abstract class UsuarioTipificacionRepository {
  abstract usuariosTipificacion: Signal<UsuarioTipificacion[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getByUsuarioCalendario(usuarioCalendarioID: number): Promise<void>;
  abstract create(data: {
    usuarioCalendarioID: number;
    tipificacionCalendarioID: number;
    activo: boolean;
  }): Promise<UsuarioTipificacion>;
  abstract update(
    usuarioTipificacionID: number,
    data: Partial<UsuarioTipificacion>
  ): Promise<UsuarioTipificacion>;
}
