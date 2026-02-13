import { Component, ElementRef, HostListener, EventEmitter, Output, Input, computed } from '@angular/core';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { APP_ICONS } from '../../../core/config/icons.config';
import { AvatarService } from '../../../infrastructure/services/avatar.service';
import { NotificationRepository } from '../../../domain/repositories/notification.repository';
import { NotificacionBackendRepository } from '../../../domain/repositories/notificacion-backend.repository';
import { AuthRepository } from '../../../domain/repositories/auth.repository';
import { PerfilRepository } from '../../../domain/repositories/perfil.repository';
import { LogoutUseCase } from '../../../domain/use-cases/auth.use-cases';
import { TourService } from '../../../infrastructure/services/tour.service';
import { NotificationsDropdownComponent } from '../../components/notifications-dropdown/notifications-dropdown.component';
import { CreateComunicadoModalComponent } from '../../components/create-comunicado-modal/create-comunicado-modal.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule, NotificationsDropdownComponent, CreateComunicadoModalComponent],
  templateUrl: './header.html',
})
export class HeaderComponent {

  open = false;
  avatarUrl = '';
  settingsSubmenuOpen = false;
  positionSubmenuOpen = false;
  notificationsOpen = false;
  comunicadoModalOpen = false;

  // Input del layout
  @Input() isMobile: boolean = false;

  @Output() toggleSidebar = new EventEmitter<void>();

  // Lucide Icons desde configuración centralizada
  readonly Menu = APP_ICONS.Menu;
  readonly Volume2 = APP_ICONS.Volume2;
  readonly VolumeOff = APP_ICONS.VolumeOff;
  readonly SettingsIcon = APP_ICONS.Settings;
  readonly Check = APP_ICONS.Check;
  readonly LogOut = APP_ICONS.LogOut;
  readonly UserIcon = APP_ICONS.User;
  readonly Bell = APP_ICONS.Bell;
  readonly MessageCircle = APP_ICONS.MessageCircle;
  readonly ChevronRight = APP_ICONS.ChevronRight;
  readonly HelpCircle = APP_ICONS.HelpCircle;

  // Computed signals para datos del usuario
  userName = computed(() => {
    const user = this.authRepo.user();
    if (!user) return 'Usuario';

    const nombreCompleto = [
      user.nombres,
      user.apellidoPaterno,
      user.apellidoMaterno
    ].filter(Boolean).join(' ');

    return nombreCompleto || 'Usuario';
  });

  userRole = computed(() => {
    const user = this.authRepo.user();
    if (!user) return 'Sin rol';

    const perfil = this.perfilRepo.perfiles().find(p => p.rolID === user.rolID);
    return perfil?.nombreRol || 'Sin rol';
  });

  // Verificar si el usuario puede enviar comunicados (Admin, Supervisor, Coordinador)
  // Roles 1, 2 y 4 pueden enviar. Rol 3 (Ejecutivo) solo lee
  canSendComunicados = computed(() => {
    const user = this.authRepo.user();
    return user?.rolID === 1 || user?.rolID === 2 || user?.rolID === 4;
  });

  // Contador de notificaciones no leídas
  notificacionesNoLeidas = computed(() => this.notificacionBackendRepo.contador().noLeidas);

  constructor(
    private eRef: ElementRef,
    private avatarService: AvatarService,
    public notificationRepo: NotificationRepository,
    public notificacionBackendRepo: NotificacionBackendRepository,
    private authRepo: AuthRepository,
    private perfilRepo: PerfilRepository,
    private logoutUseCase: LogoutUseCase,
    private router: Router,
    private tourService: TourService
  ) {}

  startTour(): void {
    this.open = false; // Cerrar el menú del avatar
    // Pequeño delay para que se cierre el menú antes de iniciar el tour
    setTimeout(() => {
      this.tourService.startTour();
    }, 300);
  }

  async ngOnInit() {
    // Cargar perfiles para poder mostrar el rol del usuario
    await this.perfilRepo.getPerfiles();

    // Generar avatar con los datos del usuario actual
    const user = this.authRepo.user();
    if (user) {
      const nombreCompleto = [
        user.nombres,
        user.apellidoPaterno,
        user.apellidoMaterno
      ].filter(Boolean).join(' ');

      this.avatarUrl = this.avatarService.buildAvatarUrl({
        name: nombreCompleto || 'Usuario',
        size: 60,
        background: '1033cf',
        color: 'fff',
        length: 2
      });
    } else {
      // Avatar por defecto si no hay usuario
      this.avatarUrl = this.avatarService.buildAvatarUrl({
        name: 'Usuario',
        size: 60,
        background: '1033cf',
        color: 'fff',
        length: 2
      });
    }
  }

  toggle() {
    this.open = !this.open;
    // Reset submenus cuando se cierra el menú principal
    if (!this.open) {
      this.settingsSubmenuOpen = false;
      this.positionSubmenuOpen = false;
    }
  }

  toggleSettingsSubmenu() {
    this.settingsSubmenuOpen = !this.settingsSubmenuOpen;
    // Cerrar position submenu si está abierto
    if (this.settingsSubmenuOpen) {
      this.positionSubmenuOpen = false;
    }
  }

  togglePositionSubmenu() {
    this.positionSubmenuOpen = !this.positionSubmenuOpen;
  }

  toggleNotifications() {
    this.notificationsOpen = !this.notificationsOpen;
    // Cerrar menú de usuario si está abierto
    if (this.notificationsOpen) {
      this.open = false;
    }
  }

  closeNotifications() {
    this.notificationsOpen = false;
  }

  openComunicadoModal() {
    this.comunicadoModalOpen = true;
  }

  closeComunicadoModal() {
    this.comunicadoModalOpen = false;
  }

  async logout(): Promise<void> {
    await this.logoutUseCase.execute();
    this.router.navigate(['/login']);
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.open = false;
      this.settingsSubmenuOpen = false;
      this.positionSubmenuOpen = false;
      this.notificationsOpen = false;
    }
  }
}
