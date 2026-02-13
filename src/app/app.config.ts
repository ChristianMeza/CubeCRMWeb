import { APP_INITIALIZER, ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { repositoryProviders } from './infrastructure/di/providers';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { tokenRefreshInterceptor } from './core/interceptors/token-refresh.interceptor';
import { httpErrorInterceptor } from './core/interceptors/http-error.interceptor';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { getSpanishPaginatorIntl } from './infrastructure/services/spanish-paginator-intl';
import { Idle, IdleExpiry, SimpleExpiry } from '@ng-idle/core';
import { provideNgxMask } from 'ngx-mask';
import { AuthRepository } from './domain/repositories/auth.repository';

function initializeAuth(authRepository: AuthRepository) {
  return () => authRepository.initializeAuth();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor, tokenRefreshInterceptor, httpErrorInterceptor])
    ),
    provideAnimationsAsync(),
    provideNgxMask(),
    { provide: MatPaginatorIntl, useValue: getSpanishPaginatorIntl() },
    Idle,
    { provide: IdleExpiry, useClass: SimpleExpiry },
    ...repositoryProviders,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeAuth,
      deps: [AuthRepository],
      multi: true
    }
  ]
};
