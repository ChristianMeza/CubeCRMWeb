import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Idle, DEFAULT_INTERRUPTSOURCES } from '@ng-idle/core';
import { LogoutUseCase } from '../../domain/use-cases/auth.use-cases';
import { AddNotificationUseCase } from '../../domain/use-cases/notification.use-cases';

@Injectable({
  providedIn: 'root'
})
export class IdleService {
  // Tiempo de inactividad en segundos (15 minutos = 900 segundos)
  private idleTime = 900;
  // Tiempo de advertencia antes de logout (30 segundos)
  private timeoutTime = 30;

  
  constructor(
    private idle: Idle,
    private router: Router,
    private logoutUseCase: LogoutUseCase,
    private addNotificationUseCase: AddNotificationUseCase
  ) {
    this.configureIdle();
  }

  private configureIdle(): void {
    // Configurar tiempo de inactividad
    this.idle.setIdle(this.idleTime);
    // Configurar tiempo de timeout (advertencia)
    this.idle.setTimeout(this.timeoutTime);
    // Configurar eventos que interrumpen la inactividad
    this.idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);

    // Evento cuando el usuario se vuelve inactivo
    this.idle.onIdleStart.subscribe(() => {
      this.addNotificationUseCase.execute({
        title: 'Inactividad detectada',
        message: `Por inactividad, serás desconectado en ${this.timeoutTime} segundos.`,
        variant: 'warning'
      });
    });

    // Evento cuando se agota el tiempo de inactividad
    this.idle.onTimeout.subscribe(async () => {
      this.addNotificationUseCase.execute({
        title: 'Sesión cerrada',
        message: 'Tu sesión ha sido cerrada por inactividad.',
        variant: 'danger'
      });

      // Cerrar sesión y redirigir
      await this.logoutUseCase.execute();
      this.router.navigate(['/login']);
      this.stop();
    });

    // Evento cuando el usuario vuelve a estar activo
    this.idle.onIdleEnd.subscribe(() => {
      // Opcionalmente puedes mostrar un mensaje
      console.log('Usuario activo nuevamente');
    });

    // Evento de advertencia (cada segundo durante el timeout)
    this.idle.onTimeoutWarning.subscribe((countdown: number) => {
      // Puedes mostrar una cuenta regresiva si lo deseas
      console.log(`Cerrando sesión en ${countdown} segundos...`);
    });
  }

  /**
   * Inicia el monitoreo de inactividad
   */
  start(): void {
    this.idle.watch();
  }

  /**
   * Detiene el monitoreo de inactividad
   */
  stop(): void {
    this.idle.stop();
  }

  /**
   * Reinicia el temporizador de inactividad
   */
  reset(): void {
    this.idle.watch();
  }

  /**
   * Configura un nuevo tiempo de inactividad (en segundos)
   */
  setIdleTime(seconds: number): void {
    this.idleTime = seconds;
    this.idle.setIdle(seconds);
  }

  /**
   * Configura un nuevo tiempo de advertencia (en segundos)
   */
  setTimeoutTime(seconds: number): void {
    this.timeoutTime = seconds;
    this.idle.setTimeout(seconds);
  }
}
