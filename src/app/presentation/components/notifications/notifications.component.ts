import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationRepository } from '../../../domain/repositories/notification.repository';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule],
  standalone: true,
  styles: [`
    /* Animación de entrada estilo PrimeNG */
    @keyframes toastEnter {
      0% {
        opacity: 0;
        transform: translateY(-100%);
      }
      60% {
        opacity: 1;
        transform: translateY(8px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* Animación de salida estilo PrimeNG */
    @keyframes toastLeave {
      0% {
        opacity: 1;
        max-height: 500px;
        transform: translateX(0);
      }
      100% {
        opacity: 0;
        max-height: 0;
        transform: translateX(100%);
        margin-bottom: 0;
        padding-top: 0;
        padding-bottom: 0;
      }
    }

    /* Barra de progreso */
    @keyframes progressShrink {
      from { transform: scaleX(1); }
      to { transform: scaleX(0); }
    }

    .toast-container {
      width: 25rem;
    }

    .toast-message {
      animation: toastEnter 0.3s ease-out forwards;
      border-radius: 6px;
      overflow: hidden;
      box-shadow:
        0 3px 14px rgba(0, 0, 0, 0.15),
        0 10px 40px rgba(0, 0, 0, 0.1);
    }

    .toast-message.removing {
      animation: toastLeave 0.3s ease-in forwards;
    }

    .toast-message:hover .progress-bar {
      animation-play-state: paused;
    }

    .toast-content {
      display: flex;
      align-items: flex-start;
      padding: 1rem;
      gap: 0.875rem;
    }

    .toast-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: 2rem;
      height: 2rem;
    }

    .toast-text {
      flex: 1;
      min-width: 0;
    }

    .toast-summary {
      font-weight: 600;
      font-size: 0.95rem;
      margin: 0;
      color: #1e1e1e;
    }

    .toast-detail {
      margin: 0.25rem 0 0 0;
      font-size: 0.875rem;
      color: #4b5563;
      line-height: 1.4;
    }

    .toast-close {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      border: none;
      background: transparent;
      cursor: pointer;
      transition: background-color 0.2s;
      flex-shrink: 0;
      color: #6b7280;
    }

    .toast-close:hover {
      background-color: rgba(0, 0, 0, 0.06);
    }

    .progress-bar {
      height: 4px;
      transform-origin: left;
      animation: progressShrink 5s linear forwards;
    }

    /* Variantes - Estilo PrimeNG con borde izquierdo */
    .toast-success {
      background: linear-gradient(to right, #f0fdf4, #ffffff);
      border-left: 6px solid #22c55e;
    }
    .toast-success .toast-icon { color: #22c55e; }
    .toast-success .progress-bar { background: #22c55e; }

    .toast-info {
      background: linear-gradient(to right, #eff6ff, #ffffff);
      border-left: 6px solid #3b82f6;
    }
    .toast-info .toast-icon { color: #3b82f6; }
    .toast-info .progress-bar { background: #3b82f6; }

    .toast-warning {
      background: linear-gradient(to right, #fffbeb, #ffffff);
      border-left: 6px solid #f59e0b;
    }
    .toast-warning .toast-icon { color: #f59e0b; }
    .toast-warning .progress-bar { background: #f59e0b; }

    .toast-danger {
      background: linear-gradient(to right, #fef2f2, #ffffff);
      border-left: 6px solid #ef4444;
    }
    .toast-danger .toast-icon { color: #ef4444; }
    .toast-danger .progress-bar { background: #ef4444; }
  `],
  template: `
    <div class="toast-container fixed z-[9999] flex flex-col gap-3"
         [class.top-5]="notificationRepo.position() === 'top-right' || notificationRepo.position() === 'top-left' || notificationRepo.position() === 'top-center'"
         [class.bottom-5]="notificationRepo.position() === 'bottom-right' || notificationRepo.position() === 'bottom-left' || notificationRepo.position() === 'bottom-center'"
         [class.right-5]="notificationRepo.position() === 'top-right' || notificationRepo.position() === 'bottom-right'"
         [class.left-5]="notificationRepo.position() === 'top-left' || notificationRepo.position() === 'bottom-left'"
         [class.left-1/2]="notificationRepo.position() === 'top-center' || notificationRepo.position() === 'bottom-center'"
         [class.-translate-x-1/2]="notificationRepo.position() === 'top-center' || notificationRepo.position() === 'bottom-center'">

      @for (n of notificationRepo.notifications(); track n.id) {
        <div class="toast-message"
             [class.toast-success]="n.variant === 'success'"
             [class.toast-info]="n.variant === 'info'"
             [class.toast-warning]="n.variant === 'warning'"
             [class.toast-danger]="n.variant === 'danger'"
             [class.removing]="removingIds().has(n.id)">

          <div class="toast-content">
            <!-- Icono -->
            <div class="toast-icon">
              @if (n.variant === 'success') {
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              }
              @if (n.variant === 'info') {
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
              }
              @if (n.variant === 'warning') {
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              }
              @if (n.variant === 'danger') {
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="15" y1="9" x2="9" y2="15"/>
                  <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
              }
            </div>

            <!-- Avatar si existe -->
            @if (n.sender) {
              <img class="w-10 h-10 rounded-full" [src]="n.sender!.avatar" />
            }

            <!-- Texto -->
            <div class="toast-text">
              @if (n.title) {
                <p class="toast-summary">{{ n.title }}</p>
              }
              @if (n.message) {
                <p class="toast-detail">{{ n.message }}</p>
              }
            </div>

            <!-- Botón cerrar -->
            <button class="toast-close" (click)="remove(n.id)" type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <!-- Barra de progreso -->
          <div class="progress-bar"></div>
        </div>
      }
    </div>
  `
})
export class NotificationsComponent {
  removingIds = signal<Set<number>>(new Set());

  constructor(public notificationRepo: NotificationRepository) { }

  remove(id: number): void {
    // Agregar animación de salida
    this.removingIds.update(ids => {
      const newIds = new Set(ids);
      newIds.add(id);
      return newIds;
    });

    // Remover después de la animación
    setTimeout(() => {
      this.notificationRepo.removeNotification(id);
      this.removingIds.update(ids => {
        const newIds = new Set(ids);
        newIds.delete(id);
        return newIds;
      });
    }, 300);
  }
}
