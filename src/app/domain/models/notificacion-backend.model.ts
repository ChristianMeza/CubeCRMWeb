/**
 * DTO para representar una notificación del backend
 */
export interface NotificacionBackendDto {
  notificacionID: number;
  comunicadoID: number;
  usuarioDestinatarioID: number;
  leido: boolean;
  fechaEnvio: string;
  fechaLectura: string | null;
  titulo: string;
  mensaje: string;
  nombreEmisor: string;
}

/**
 * DTO para el contador de notificaciones
 */
export interface ContadorNotificacionesDto {
  noLeidas: number;
  total: number;
}

/**
 * DTO para marcar notificaciones como leídas
 */
export interface MarcarLeidasDto {
  notificacionIDs: number[];
}

/**
 * Respuesta al marcar notificaciones como leídas
 */
export interface MarcarLeidasResponse {
  message: string;
  contador: ContadorNotificacionesDto;
}

/**
 * DTO para notificación recibida por SignalR
 */
export interface NotificacionSignalRDto {
  notificacionID: number;
  comunicadoID: number;
  usuarioDestinatarioID: number;
  titulo: string;
  mensaje: string;
  nombreEmisor: string;
  fechaEnvio: string;
}
