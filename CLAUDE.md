# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm start          # Dev server (ng serve)
npm run build      # Production build (outputs to dist/)
npm run watch      # Continuous dev build
npm test           # Run unit tests (Karma + Jasmine)
```

Environment files: `src/environments/environment.ts` (dev) and `environment.prod.ts` (prod). Production build auto-swaps via file replacement in angular.json.

## Architecture

**Clean Architecture** with four layers under `src/app/`:

- **domain/** — Framework-independent business logic: entities, abstract repository interfaces, use cases, and shared models (`PagedResult<T>`, `QueryParameters`). No Angular imports allowed here.
- **data/** — Repository implementations (HTTP calls via `HttpClient` + signal-based state). Each repo extends a domain abstract class.
- **infrastructure/** — DI provider mappings (`infrastructure/di/providers.ts` maps abstract repos → implementations) and infrastructure services (paginator i18n, tour service).
- **presentation/** — UI: `pages/` (route-level, lazy-loaded), `components/` (reusable), `layouts/` (main layout with sidebar/header/footer).
- **core/** — Cross-cutting: route guards (`authGuard`, `publicGuard`, `roleGuard`, `adminGuard`), HTTP interceptors (auth token, token refresh, error handling), and shared services (idle, avatar, validation, permissions).

### Key Patterns

- **All components are standalone** (no NgModules). New components should follow this pattern.
- **Signal-based state**: Repositories use `WritableSignal` / `computed` for reactive state instead of RxJS subjects. Prefer signals for component state.
- **Use Case pattern**: Business operations are encapsulated in use-case classes in `domain/use-cases/`. One use case per operation.
- **Repository pattern**: Domain defines abstract classes, data layer implements them. Wired via `repositoryProviders` array in `infrastructure/di/providers.ts`.
- **Lazy loading**: All page components use `loadComponent` in routes — no eager module loading.

### Authentication & Authorization

JWT-based auth with access/refresh tokens in localStorage. Three interceptors chain: `authInterceptor` → `tokenRefreshInterceptor` → `httpErrorInterceptor`. Four role levels: Admin (1), Supervisor (2), Ejecutivo (3), Coordinador (4). Permission checks via `PermissionService` which exposes computed signals (`canEdit`, `isAdmin`, `isReadOnly`, `canEditModule()`).

### Real-Time

SignalR hub for push notifications. Connection managed in `LayoutComponent` lifecycle (connect on init, disconnect on destroy).

## Styling

- **Tailwind CSS v4** as primary utility framework (via `@tailwindcss/postcss`).
- **Angular Material v20** for complex components (tables, dialogs, form fields) with custom theme in `custom-theme.scss`.
- **Custom design system** in `src/styles.css`: CSS variables for Movistar brand colors (`--movistar-blue`, `--movistar-green`, `--movistar-magenta`), responsive typography scale, button/card/badge/table utility classes.
- Components are generated **without style files** (`skipTests: true`, inline styles via Tailwind classes in templates).

## Icons

Centralized in `core/config/icons.config.ts` using **lucide-angular**. All icons must be registered there for tree-shaking. Use `getIcon(name: AppIconName)` helper and the `AppIconName` type for type-safe icon references.

## Code Conventions

- **TypeScript strict mode** with strict templates enabled.
- **Prettier**: 100 char width, single quotes, 2-space indent.
- **File naming**: kebab-case. **Classes**: PascalCase. **Repositories**: `FooRepository` (abstract) + `FooRepositoryImpl` (concrete).
- **Component prefix**: `app`.
- **Spanish UI**: Paginator and user-facing text in Spanish. Backend API at `grupogss.com.pe`.

## Session Management

`IdleService` triggers auto-logout after 15 minutes of inactivity (with 30-second warning). Monitors mouse, keyboard, and touch events.
