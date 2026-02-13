import { Provider } from '@angular/core';
import { AuthRepository } from '../../domain/repositories/auth.repository';
import { NotificationRepository } from '../../domain/repositories/notification.repository';
import { PerfilRepository } from '../../domain/repositories/perfil.repository';
import { UsuarioRepository } from '../../domain/repositories/usuario.repository';
import { CalendarioRepository } from '../../domain/repositories/calendario.repository';
import { TipificacionCalendarioRepository } from '../../domain/repositories/tipificacion-calendario.repository';
import { RolRepository } from '../../domain/repositories/rol.repository';
import { UsuarioCalendarioRepository } from '../../domain/repositories/usuario-calendario.repository';
import { UsuarioTipificacionRepository } from '../../domain/repositories/usuario-tipificacion.repository';
import { TematicosRepository } from '../../domain/repositories/tematicos.repository';
import { MarcaModeloRepository } from '../../domain/repositories/marca-modelo.repository';
import { MixProductoRepository } from '../../domain/repositories/mix-producto.repository';
import { PromocionRepository } from '../../domain/repositories/promocion.repository';
import { VelocidadRepository } from '../../domain/repositories/velocidad.repository';
import { RegistroVentaRepository } from '../../domain/repositories/registro-venta.repository';
import { MetodoValidacionRepository } from '../../domain/repositories/metodo-validacion.repository';
import { ComunicadoRepository } from '../../domain/repositories/comunicado.repository';
import { NotificacionBackendRepository } from '../../domain/repositories/notificacion-backend.repository';
import { AuthRepositoryImpl } from '../../data/repositories/auth.repository.impl';
import { PerfilRepositoryImpl } from '../../data/repositories/perfil.repository.impl';
import { UsuarioRepositoryImpl } from '../../data/repositories/usuario.repository.impl';
import { NotificationRepositoryImpl } from '../../data/repositories/notification.repository.impl';
import { CalendarioRepositoryImpl } from '../../data/repositories/calendario.repository.impl';
import { TipificacionCalendarioRepositoryImpl } from '../../data/repositories/tipificacion-calendario.repository.impl';
import { RolRepositoryImpl } from '../../data/repositories/rol.repository.impl';
import { UsuarioCalendarioRepositoryImpl } from '../../data/repositories/usuario-calendario.repository.impl';
import { UsuarioTipificacionRepositoryImpl } from '../../data/repositories/usuario-tipificacion.repository.impl';
import { TematicosRepositoryImpl } from '../../data/repositories/tematicos.repository.impl';
import { RegionesComunaRepository } from '../../domain/repositories/regiones-comuna.repository';
import { RegionesComunaRepositoryImpl } from '../../data/repositories/regiones-comuna.repository.impl';
import { MarcaModeloRepositoryImpl } from '../../data/repositories/marca-modelo.repository.impl';
import { MixProductoRepositoryImpl } from '../../data/repositories/mix-producto.repository.impl';
import { PromocionRepositoryImpl } from '../../data/repositories/promocion.repository.impl';
import { VelocidadRepositoryImpl } from '../../data/repositories/velocidad.repository.impl';
import { RegistroVentaRepositoryImpl } from '../../data/repositories/registro-venta.repository.impl';
import { MetodoValidacionRepositoryImpl } from '../../data/repositories/metodo-validacion.repository.impl';
import { TipoEntregaRepository } from '../../domain/repositories/tipo-entrega.repository';
import { TipoEntregaRepositoryImpl } from '../../data/repositories/tipo-entrega.repository.impl';
import { TipoLineaRepository } from '../../domain/repositories/tipo-linea.repository';
import { TipoLineaRepositoryImpl } from '../../data/repositories/tipo-linea.repository.impl';
import { TipoVentaRepository } from '../../domain/repositories/tipo-venta.repository';
import { TipoVentaRepositoryImpl } from '../../data/repositories/tipo-venta.repository.impl';
import { CompaniaDonanteRepository } from '../../domain/repositories/compania-donante.repository';
import { CompaniaDonanteRepositoryImpl } from '../../data/repositories/compania-donante.repository.impl';
import { QuienRecibeRepository } from '../../domain/repositories/quien-recibe.repository';
import { QuienRecibeRepositoryImpl } from '../../data/repositories/quien-recibe.repository.impl';
import { DashboardRepository } from '../../domain/repositories/dashboard.repository';
import { DashboardRepositoryImpl } from '../../data/repositories/dashboard.repository.impl';
import { ComunicadoRepositoryImpl } from '../../data/repositories/comunicado.repository.impl';
import { NotificacionBackendRepositoryImpl } from '../../data/repositories/notificacion-backend.repository.impl';
import { PlanRepository } from '../../domain/repositories/plan.repository';
import { PlanRepositoryImpl } from '../../data/repositories/plan.repository.impl';

/**
 * Providers para la inyección de dependencias siguiendo Clean Architecture
 * Las abstracciones (domain/repositories) se mapean a implementaciones concretas (data/repositories)
 */
export const repositoryProviders: Provider[] = [
  {
    provide: AuthRepository,
    useClass: AuthRepositoryImpl
  },
  {
    provide: NotificationRepository,
    useClass: NotificationRepositoryImpl
  },
  {
    provide: PerfilRepository,
    useClass: PerfilRepositoryImpl
  },
  {
    provide: UsuarioRepository,
    useClass: UsuarioRepositoryImpl
  },
  {
    provide: CalendarioRepository,
    useClass: CalendarioRepositoryImpl
  },
  {
    provide: TipificacionCalendarioRepository,
    useClass: TipificacionCalendarioRepositoryImpl
  },
  {
    provide: RolRepository,
    useClass: RolRepositoryImpl
  },
  {
    provide: UsuarioCalendarioRepository,
    useClass: UsuarioCalendarioRepositoryImpl
  },
  {
    provide: UsuarioTipificacionRepository,
    useClass: UsuarioTipificacionRepositoryImpl
  },
  {
    provide: TematicosRepository,
    useClass: TematicosRepositoryImpl
  },
  {
    provide: RegionesComunaRepository,
    useClass: RegionesComunaRepositoryImpl
  },
  {
    provide: MarcaModeloRepository,
    useClass: MarcaModeloRepositoryImpl
  },
  {
    provide: MixProductoRepository,
    useClass: MixProductoRepositoryImpl
  },
  {
    provide: PromocionRepository,
    useClass: PromocionRepositoryImpl
  },
  {
    provide: VelocidadRepository,
    useClass: VelocidadRepositoryImpl
  },
  {
    provide: RegistroVentaRepository,
    useClass: RegistroVentaRepositoryImpl
  },
  {
    provide: MetodoValidacionRepository,
    useClass: MetodoValidacionRepositoryImpl
  },
  {
    provide: TipoEntregaRepository,
    useClass: TipoEntregaRepositoryImpl
  },
    {
    provide: TipoLineaRepository,
    useClass: TipoLineaRepositoryImpl
  },
    {
    provide: TipoVentaRepository,
    useClass: TipoVentaRepositoryImpl
  },
    {
    provide: CompaniaDonanteRepository,
    useClass: CompaniaDonanteRepositoryImpl
  },
  {
    provide: QuienRecibeRepository,
    useClass: QuienRecibeRepositoryImpl
  },
  {
    provide: DashboardRepository,
    useClass: DashboardRepositoryImpl
  },
  {
    provide: ComunicadoRepository,
    useClass: ComunicadoRepositoryImpl
  },
  {
    provide: NotificacionBackendRepository,
    useClass: NotificacionBackendRepositoryImpl
  },
  {
    provide: PlanRepository,
    useClass: PlanRepositoryImpl
  }
];
