import { Signal } from '@angular/core';
import { Notification } from '../entities/notification.entity';

export type NotificationPosition = 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';

export abstract class NotificationRepository {
  abstract notifications: Signal<Notification[]>;
  abstract soundEnabled: Signal<boolean>;
  abstract position: Signal<NotificationPosition>;
  abstract addNotification(notification: Omit<Notification, 'id'>): void;
  abstract removeNotification(id: number): void;
  abstract toggleSound(): void;
  abstract setPosition(position: NotificationPosition): void;
}
