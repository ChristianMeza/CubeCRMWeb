

import { Component, signal, effect } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { NotificationsComponent } from './presentation/components/notifications/notifications.component';
import { IdleService } from './core/services/idle.service';
import { AuthRepository } from './domain/repositories/auth.repository';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NotificationsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CovisianBatchWeb');

  constructor(
    private idleService: IdleService,
    private authRepo: AuthRepository,
    private router: Router
  ) {
    // Iniciar/detener idle service según el estado de autenticación
    effect(() => {
      const user = this.authRepo.user();

      if (user) {
        // Usuario autenticado: iniciar monitoreo de inactividad
        this.idleService.start();
      } else {
        // Usuario no autenticado: detener monitoreo
        this.idleService.stop();
      }
    });

    // Detener idle service en la página de login
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        if (event.url === '/login' || event.url === '/') {
          this.idleService.stop();
        }
      });
  }
}
