import { Signal, WritableSignal } from '@angular/core';
import { Credentials } from '../entities/credentials.entity';
import { Usuario } from '../entities/usuario.entity';


export abstract class AuthRepository {
  // Signals de estado
  abstract user: WritableSignal<Usuario | null>;
  abstract isAuthenticated: Signal<boolean>;
  abstract loading: WritableSignal<boolean>;
  abstract error: WritableSignal<string | null>;

  // Inicialización (refresh silencioso al cargar la app)
  abstract initializeAuth(): Promise<boolean>;

  // Métodos que modifican el estado
  abstract login(credentials: Credentials): Promise<void>;
  abstract logout(): Promise<void>;
  abstract getUserData(username: string): Promise<Usuario>;
  abstract refreshToken(): Promise<boolean>;
  abstract isTokenExpired(): boolean;

  // Access token en memoria (para interceptors)
  abstract getAccessToken(): string | null;
}
