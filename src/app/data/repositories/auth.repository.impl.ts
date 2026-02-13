import { Injectable, Signal, WritableSignal, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthRepository } from '../../domain/repositories/auth.repository';
import { Credentials } from '../../domain/entities/credentials.entity';
import { Usuario } from '../../domain/entities/usuario.entity';
import { AuthResponse, RefreshTokenResponse } from '../../domain/entities/login-response.entity';
import { environment } from '../../../environments/environment';
import { UsuarioRepository } from '../../domain/repositories/usuario.repository';


@Injectable({
  providedIn: 'root'
})
export class AuthRepositoryImpl extends AuthRepository {

  private readonly apiUrl = `${environment.apiUrl}/Auth`;
  private usuarioRepository = inject(UsuarioRepository);

  // Access token solo en memoria (nunca en localStorage)
  private accessToken: string | null = null;

  // Deduplicar llamadas concurrentes a refreshToken
  private refreshPromise: Promise<boolean> | null = null;

  // Signals
  user: WritableSignal<Usuario | null> = signal<Usuario | null>(null);
  loading: WritableSignal<boolean> = signal(false);
  error: WritableSignal<string | null> = signal(null);

  // Derivado
  isAuthenticated: Signal<boolean> = computed(() => !!this.user());

  constructor(private http: HttpClient) {
    super();
    // NO hacer nada aquí. APP_INITIALIZER llama a initializeAuth()
  }

  // =========================
  // INICIALIZACIÓN (APP_INITIALIZER)
  // =========================
  async initializeAuth(): Promise<boolean> {
    const userJson = localStorage.getItem('user_data');
    if (!userJson) {
      return false; // No hay sesión previa
    }

    // Intentar obtener nuevo access token usando la cookie de refresh
    const refreshed = await this.refreshToken();
    if (!refreshed) {
      return false; // Cookie expirada o inválida, clearSession ya limpió todo
    }

    // Refresh exitoso: restaurar usuario desde localStorage
    try {
      const userData = JSON.parse(userJson);
      const usuario = new Usuario(
        userData.usuarioID,
        userData.rolID,
        userData.nombreUsuario,
        userData.nombres,
        userData.apellidoPaterno,
        userData.apellidoMaterno,
        userData.email,
        userData.activo,
        new Date(userData.fechaCreacion),
        userData.usuarioCreacion,
        userData.isLogged,
        userData.lastConnection
      );
      this.user.set(usuario);
      return true;
    } catch {
      this.clearSession();
      return false;
    }
  }

  // Obtener el access token desde memoria (para interceptors)
  getAccessToken(): string | null {
    return this.accessToken;
  }

  // =========================
  // LOGIN
  // =========================
  async login(credentials: Credentials): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await this.http
        .post<AuthResponse>(`${this.apiUrl}/login`, credentials, {
          withCredentials: true
        })
        .toPromise();

      if (!response) {
        throw new Error('Respuesta inválida del servidor');
      }

      // 1️⃣ Guardar access token solo en memoria
      this.accessToken = response.token;

      // 2️⃣ Construir usuario
      const apellidos = response.lastName?.split(' ') || [];
      const apellidoPaterno = apellidos[0] || '';
      const apellidoMaterno = apellidos.slice(1).join(' ') || null;

      const usuario = new Usuario(
        response.usuarioID,
        response.rolID,
        response.username,
        response.firstName,
        apellidoPaterno,
        apellidoMaterno,
        response.email,
        true,
        new Date(),
        'SYSTEM',
        response.isLogged || false,
        response.lastConnection || null
      );

      // 3️⃣ Guardar datos de usuario en localStorage (sin tokens)
      localStorage.setItem('user_data', JSON.stringify(usuario));

      // 4️⃣ Actualizar estado
      this.user.set(usuario);

      // 5️⃣ Actualizar estado de conexión en el servidor
      await this.usuarioRepository.updateConnectionStatus(usuario.usuarioID, {
        lastConnection: new Date().toISOString(),
        isLogged: true
      });
    } catch (error: any) {
      const errorMessage =
        error?.error?.message ||
        error?.message ||
        'Error al iniciar sesión. Verifica tus credenciales.';
      this.error.set(errorMessage);
      throw error;
    } finally {
      this.loading.set(false);
    }
  }


  // =========================
  // LOGOUT
  // =========================
  async logout(): Promise<void> {
    const currentUser = this.user();

    // Actualizar estado de conexión en el servidor
    if (currentUser?.usuarioID) {
      await this.usuarioRepository.updateConnectionStatus(currentUser.usuarioID, {
        lastConnection: new Date().toISOString(),
        isLogged: false
      });
    }

    // Llamar al backend para limpiar la cookie de refresh
    try {
      await this.http
        .post(`${this.apiUrl}/logout`, {}, { withCredentials: true })
        .toPromise();
    } catch {
      // Continuar con el logout local aunque falle la llamada al backend
    }

    this.clearSession();
  }

  // Limpiar sesión local
  private clearSession(): void {
    this.accessToken = null;
    localStorage.removeItem('user_data');
    this.user.set(null);
    this.error.set(null);
  }

  // =========================
  // GET USER DATA
  // =========================
  async getUserData(username: string): Promise<Usuario> {
    const response = await this.http
      .get<any>(`${this.apiUrl}/user/${username}`)
      .toPromise();

    if (!response) {
      throw new Error('No se pudo obtener los datos del usuario');
    }

    const apellidos = response.lastName?.split(' ') || [];
    const apellidoPaterno = apellidos[0] || '';
    const apellidoMaterno = apellidos.slice(1).join(' ') || null;

    const usuario = new Usuario(
      response.usuarioID,
      0,
      response.username,
      response.firstName,
      apellidoPaterno,
      apellidoMaterno,
      response.email,
      true,
      new Date(),
      'SYSTEM',
      response.isLogged || false,
      response.lastConnection || null
    );

    return usuario;
  }

  // =========================
  // REFRESH TOKEN
  // =========================
  async refreshToken(): Promise<boolean> {
    // Si ya hay un refresh en curso, reutilizar la misma promesa
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this.executeRefresh();

    try {
      return await this.refreshPromise;
    } finally {
      this.refreshPromise = null;
    }
  }

  private async executeRefresh(): Promise<boolean> {
    try {
      const response = await this.http
        .post<RefreshTokenResponse>(`${this.apiUrl}/refresh`, {}, {
          withCredentials: true
        })
        .toPromise();

      if (!response) {
        throw new Error('No se pudo refrescar el token');
      }

      // Guardar nuevo access token en memoria
      this.accessToken = response.token;

      return true;
    } catch (error) {
      console.error('Error al refrescar token:', error);
      this.clearSession();
      return false;
    }
  }

  // =========================
  // IS TOKEN EXPIRED
  // =========================
  isTokenExpired(): boolean {
    if (!this.accessToken) {
      return true;
    }

    try {
      const payload = JSON.parse(atob(this.accessToken.split('.')[1]));
      const expirationDate = new Date(payload.exp * 1000);
      const now = new Date();

      // Considerar expirado si faltan menos de 5 minutos
      const fiveMinutesFromNow = new Date(now.getTime() + 5 * 60 * 1000);

      return expirationDate <= fiveMinutesFromNow;
    } catch (error) {
      console.error('Error al verificar expiración del token:', error);
      return true;
    }
  }
}
