import { Signal } from '@angular/core';
import { UsuarioCalendario } from '../entities/usuario-calendario.entity';

export abstract class UsuarioCalendarioRepository {
  abstract usuariosCalendario: Signal<UsuarioCalendario[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getUsuariosCalendario(): Promise<void>;
  abstract createUsuarioCalendario(data: {
    usuarioID: number;
    calendarioID: number;
    activo: boolean;
  }): Promise<UsuarioCalendario>;
  abstract updateUsuarioCalendario(
    usuarioCalendarioID: number,
    data: Partial<UsuarioCalendario>
  ): Promise<UsuarioCalendario>;
}
