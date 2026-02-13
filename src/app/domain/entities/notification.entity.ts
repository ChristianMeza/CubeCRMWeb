export class Notification {
  constructor(
    public id: number,
    public variant: 'info' | 'success' | 'warning' | 'danger' | 'message',
    public title?: string,
    public message?: string,
    public sender?: NotificationSender
  ) {}
}

export interface NotificationSender {
  name: string;
  avatar: string;
}
