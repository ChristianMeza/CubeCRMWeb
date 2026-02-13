import { Injectable } from '@angular/core';
import { NotificationRepository } from '../repositories/notification.repository';
import { Notification } from '../entities/notification.entity';

@Injectable({ providedIn: 'root' })
export class AddNotificationUseCase {
  constructor(private notificationRepository: NotificationRepository) {}

  execute(notification: Omit<Notification, 'id'>): void {
    if (!notification.variant) {
      throw new Error('El tipo de notificación es requerido');
    }

    this.notificationRepository.addNotification(notification);
  }
}
