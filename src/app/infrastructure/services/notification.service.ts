import { Injectable, signal } from '@angular/core';

export interface NotificationData {
  id: number;
  title?: string;
  message?: string;
  variant: 'info' | 'success' | 'warning' | 'danger' | 'message';
  sender?: { name: string; avatar: string };
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  notifications = signal<NotificationData[]>([]);

  notify(notification: Omit<NotificationData, 'id'>) {

    // --- 🔥 PREVENIR DUPLICADOS ---
    const exists = this.notifications().some(n =>
      n.title === notification.title &&
      n.message === notification.message &&
      n.variant === notification.variant
    );

    if (exists) return; // 👈 simple, elegante y efectivo

    const id = Date.now();
    this.notifications.update(list =>
      [...list, { ...notification, id }].slice(-20)
    );

    try {
      const audio = new Audio(
        'https://res.cloudinary.com/ds8pgw1pf/video/upload/v1728571480/penguinui/component-assets/sounds/ding.mp3'
      );
      
      audio.play();
    } catch {}

    setTimeout(() => this.remove(id), 3000);
  }

  remove(id: number) {
    this.notifications.update(list =>
      list.filter(n => n.id !== id)
    );
  }
}
