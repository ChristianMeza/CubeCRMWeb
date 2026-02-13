import { Injectable } from '@angular/core';
import { AuthRepository } from '../repositories/auth.repository';
import { Credentials } from '../entities/credentials.entity';
import { Usuario } from '../entities/usuario.entity';

@Injectable({ providedIn: 'root' })
export class LoginUseCase {
  constructor(private authRepository: AuthRepository) {}

  get user() {
    return this.authRepository.user;
  }

  get loading() {
    return this.authRepository.loading;
  }

  get error() {
    return this.authRepository.error;
  }

  async execute(credentials: Credentials): Promise<void> {
    await this.authRepository.login(credentials);
  }
}

@Injectable({ providedIn: 'root' })
export class LogoutUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(): Promise<void> {
    await this.authRepository.logout();
  }
}

@Injectable({ providedIn: 'root' })
export class GetUserDataUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(username: string): Promise<Usuario> {
    return await this.authRepository.getUserData(username);
  }
}

@Injectable({ providedIn: 'root' })
export class RefreshTokenUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(): Promise<boolean> {
    return await this.authRepository.refreshToken();
  }
}

@Injectable({ providedIn: 'root' })
export class IsTokenExpiredUseCase {
  constructor(private authRepository: AuthRepository) {}

  execute(): boolean {
    return this.authRepository.isTokenExpired();
  }
}
