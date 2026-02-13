import { Injectable, signal } from '@angular/core';
import { NotificationRepository, NotificationPosition } from '../../domain/repositories/notification.repository';
import { Notification } from '../../domain/entities/notification.entity';

@Injectable({ providedIn: 'root' })
export class NotificationRepositoryImpl extends NotificationRepository {
  notifications = signal<Notification[]>([]);
  soundEnabled = signal<boolean>(this.loadSoundPreference());
  position = signal<NotificationPosition>(this.loadPositionPreference());

  private loadSoundPreference(): boolean {
    const saved = localStorage.getItem('notificationSoundEnabled');
    return saved !== null ? JSON.parse(saved) : true; // Por defecto habilitado
  }

  private loadPositionPreference(): NotificationPosition {
    const saved = localStorage.getItem('notificationPosition');
    return (saved as NotificationPosition) || 'top-center'; // Por defecto top-right
  }

  toggleSound(): void {
    const newValue = !this.soundEnabled();
    this.soundEnabled.set(newValue);
    localStorage.setItem('notificationSoundEnabled', JSON.stringify(newValue));
  }

  setPosition(position: NotificationPosition): void {
    this.position.set(position);
    localStorage.setItem('notificationPosition', position);
  }

  addNotification(notification: Omit<Notification, 'id'>): void {
    const exists = this.notifications().some(n =>
      n.title === notification.title &&
      n.message === notification.message &&
      n.variant === notification.variant
    );
    if (exists) return;
    const id = Date.now();
    const newNotification = new Notification(
      id,
      notification.variant,
      notification.title,
      notification.message,
      notification.sender
    );
    this.notifications.update(list =>
      [...list, newNotification].slice(-20)
    );

    // Solo reproducir sonido si está habilitado
    if (this.soundEnabled()) {
      try {
        const audio = new Audio(
          'https://res.cloudinary.com/ds8pgw1pf/video/upload/v1728571480/penguinui/component-assets/sounds/ding.mp3'
        );
        audio.play();
      } catch {}
    }

    setTimeout(() => this.removeNotification(id), 3000);
  }

  removeNotification(id: number): void {
    this.notifications.update(list =>
      list.filter(n => n.id !== id)
    );
  }
}
