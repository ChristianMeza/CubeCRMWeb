/**
 * Configuración centralizada de Lucide Icons
 *
 * Todos los íconos del proyecto se importan aquí para:
 * - Mantener consistencia visual
 * - Tree-shaking automático (solo se empaquetan los usados)
 * - Facilitar mantenimiento y actualizaciones
 *
 * IMPORTANTE: Solo agregar los íconos que realmente se usan en el proyecto
 */

import {
  // Navegación
  Menu,
  X,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  ChevronDown,

  // Acciones
  Check,
  Search,
  Plus,
  Edit,
  Download,
  FileText,
  Eye,
  View,
  RefreshCw,

  // Dashboard
  TrendingUp,
  ShoppingCart,
  Target,
  Phone,
  PhoneOff,
  CheckCircle,
  MapPin,
  Star,
  BarChart2,
  CalendarX2,

  // Usuario y Roles
  User,
  Users,
  LogOut,
  Settings,
  ShieldCheck,
  UserPen,

  // Calendario y Tiempo
  Calendar,
  Clock,
  Clipboard,
  CalendarArrowDown,
  CalendarCog,
  Timer,

  // Comunicación
  Bell,
  MessageCircle,
  Megaphone,
  CheckCheck,
  Inbox,
  Loader2,
  Send,
  History,
  PlusCircle,
  BarChart3,
  EyeOff,

  // Multimedia
  Volume2,
  VolumeOff,

  // Ayuda
  HelpCircle,

  // Estados
  XCircle,
  Zap,

  //libros
  BookCheck ,

  //Ubicacion
  MapPinHouse,

  // Dispositivos
  Smartphone,

  // Configuración
  Settings2,

  // Tipificación
  ClipboardList,
  Database,
  type LucideIconData
} from 'lucide-angular';

/**
 * Íconos actualmente en uso en el proyecto
 */
export const APP_ICONS = {
  // Navegación
  Menu,              // Header - menú hamburguesa
  X,                 // Modal - botón cerrar
  LayoutDashboard,   // Sidebar - Dashboard
  ChevronLeft,       // Calendarios - paginación anterior
  ChevronRight,      // Calendarios - paginación siguiente
  ChevronDown,       // Calendarios - accordion collapse

  // Acciones
  Check,             // Header - checkmarks en menú de posiciones
  Search,            // Usuarios, Calendarios - búsqueda
  Plus,              // Usuarios - nuevo usuario
  Edit,              // Usuarios, Calendarios - editar
  Download,          // Usuarios - exportar CSV
  FileText,          // Usuarios, Calendarios - exportar PDF / documentos
  Eye,               // Ventas Registradas - ver detalles
  View,              // Ventas Registradas - ver detalles
  RefreshCw,         // Dashboard - actualizar datos

  // Dashboard
  TrendingUp,        // Dashboard - tendencia ventas
  ShoppingCart,      // Dashboard - ventas
  Target,            // Dashboard - métricas de conversión
  Phone,             // Dashboard - contactos
  PhoneOff,          // Dashboard - no contacto
  CheckCircle,       // Dashboard - efectivos
  MapPin,            // Dashboard - regiones
  Star,              // Dashboard - producto estrella
  BarChart2,         // Dashboard - empty state charts
  CalendarX2,        // Dashboard - empty state periodo

  // Usuario y Roles
  User,              // Header - ícono de perfil
  Users,             // Sidebar - Usuarios
  LogOut,            // Header - logout
  Settings,          // Header - configuración de notificaciones
  ShieldCheck,       // Sidebar - Roles
  UserPen,           // Sidebar - Usuarios
  // Calendario y Tiempo
  Calendar,          // Sidebar, Calendarios - calendarios
  Clock,             // Calendarios - horario
  Clipboard,         // Calendarios - intervalo y contador
  CalendarArrowDown, // Calendarios - flecha hacia abajo
  CalendarCog,
  Timer,
  // Comunicación
  Bell,              // Header - notificaciones
  MessageCircle,     // Header - mensajes
  Megaphone,         // Header - crear comunicado
  CheckCheck,        // Notificaciones - marcar todas leídas
  Inbox,             // Notificaciones - estado vacío
  Loader2,           // Loading spinner
  Send,              // Enviar comunicado
  History,           // Historial de comunicados
  PlusCircle,        // Nuevo comunicado tab
  BarChart3,         // Estadísticas
  EyeOff,            // No leídos

  // Multimedia
  Volume2,           // Header - volumen activo
  VolumeOff,         // Header - volumen silenciado

  // Ayuda
  HelpCircle,        // Header - menú de ayuda

  // Estados
  XCircle,           // Calendarios - errores
  Zap,               // Calendarios - integración SGA

  // Libros
  BookCheck,

  // Ubicacion
  MapPinHouse,

  // Dispositivos
  Smartphone,

  // Configuración
  Settings2,

  // Tipificación
  ClipboardList,
  Database
};

/**
 * Tipo para validación de nombres de íconos
 */
export type AppIconName = keyof typeof APP_ICONS;

/**
 * Helper para obtener el ícono por nombre
 */
export function getIcon(name: AppIconName): LucideIconData {
  return APP_ICONS[name];
}
