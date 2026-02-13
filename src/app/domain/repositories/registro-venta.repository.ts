import { Signal } from '@angular/core';
import { Observable } from 'rxjs';
import { RegistroVenta } from '../entities/registro-venta.entity';
import { PagedResult } from '../models/paged-result.model';
import { QueryParameters } from '../models/query-parameters.model';

export interface CreateRegistroVentaDto {
  usuarioID: number;
  regionComunaID: number;
  tematicoID: number;
  producto: string;
  numeroAPortar: string;
  numeroGrabacion: string;
  numeroRUT: string;
  nombres: string;
  apellidos: string;
  fechaVencimientoRUT: Date | string | null;
  correoElectronico: string;
  tipoLinea: string;
  companiaDonante: string;
  metodoValidacion: string;
  tipoVenta: string;
  planVendido: string;
  codigoCAP: string;
  medioVenta: string;
  base: string;
  mixProducto: string;
  promocion: string;
  velocidades: string;
  cicloFacturacion: string;
  tipoEntrega: string;
  quienRecibe: string;
  fechaAgenda: Date | string | null;
  marcaModelo: string;
  precio: string;
  numeroCuotas: string;
  numeroOrden: string;
  numeroCaso: string;
  calle: string;
  calleNumero: string;
  direccionCompleta: string;
  numeroPiso: string;
  numeroDepartamento: string;
  motivoValidacionCalle: string;
  nroContactoAdicional1: string;
  nroContactoAdicional2: string;
  adicionales: string;
  nroAdicional: string;
  observaciones: string;
  fechaInicioGestion: Date | string;
  fechaFinGestion: Date | string;
  numeroARenovar: string;
  fechaEntrega: Date | string | null;
  aceleramiento: string;
  seguro: string;
  tipoFinanciamiento: string;
  skuAccesorio: string;
  fechaAgendamientoEntrega: Date | string | null;
}

export abstract class RegistroVentaRepository {
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;
  abstract pagedResult: Signal<PagedResult<RegistroVenta> | null>;

  abstract createRegistroVenta(dto: CreateRegistroVentaDto): Promise<void>;
  abstract getRegistrosVentaPaged(params: QueryParameters): Observable<PagedResult<RegistroVenta>>;
  abstract getRegistrosVentaByUsuarioPaged(usuarioID: number, params: QueryParameters): Observable<PagedResult<RegistroVenta>>;
}
