// Tipos de Producto
export type TipoProducto = 'portabilidad' | 'recambio' | 'capta-fija';

// Tipos de Resultado de Contacto
export type ResultadoContacto = 'efectivo' | 'no-efectivo' | 'no-contacto';

// Tipos de Filtro
export type TipoFiltro = 'dia' | 'semana' | 'mes' | 'anio';

// Filtros del Dashboard
export interface DashboardFiltros {
  tipoFiltro: TipoFiltro;
  anio: number;
  mes?: number;
  semana?: number;
  dia?: number;
  ejecutivoId?: number | null;
}

export interface DashboardStats {
  // ========== FILTROS APLICADOS ==========
  filtros: DashboardFiltros;

  // ========== KPIs PRINCIPALES ==========
  totalVentas: number;
  periodoVentas: string;              // "Enero 2025", "Semana 2 - enero 2025", etc.
  tiempoPromedioGestion: number;      // en segundos
  ejecutivosLogueados: number;

  // ========== KPIs DE TIPO DE VENTA (PORTA/ALTA) ==========
  cantidadPortas: number;
  cantidadAltas: number;

  // ========== KPIs DE BIOMETRÍA ==========
  biometriaOnline: number;
  biometriaCalle: number;

  // ========== KPIs POR RESULTADO DE CONTACTO ==========
  totalGestiones: number;
  contactosEfectivos: number;         // Ventas cerradas
  contactosNoEfectivos: number;       // Contacto sin venta
  noContactos: number;                // Sin contacto
  tasaConversion: number;             // % Efectivos / Total Contactos
  tasaContactabilidad: number;        // % (Efectivos + No Efectivos) / Total

  // ========== KPIs POR TIPO DE PRODUCTO ==========
  ventasPortabilidad: number;
  ventasRecambio: number;
  ventasCaptaFija: number;
  productoEstrella: TipoProducto | string;

  // ========== MÉTRICAS DE EFICIENCIA ==========
  gestionesPorHora: number;
  tiempoHastaVenta: number;           // segundos promedio hasta contacto efectivo
  ratioIntentosExito: number;         // intentos promedio para lograr venta
  mejorHorarioContacto: string;       // hora con mayor tasa de efectividad

  // ========== DATOS PARA GRÁFICOS ==========
  ventasPorPeriodo: VentasPorPeriodo[];
  ventasPorDiaProducto: VentasPorDiaProducto[];   // Detalle por día y producto
  ventasPorProducto: VentasPorCategoria[];
  ventasPorTipo: VentasPorCategoria[];
  ventasPorCompania: VentasPorCategoria[];
  topEjecutivos: TopEjecutivo[];

  // ========== DATOS PARA GRÁFICO DE RESULTADOS ==========
  distribucionResultados: DistribucionResultado[];

  // ========== DATOS PARA HEATMAP PRODUCTO x RESULTADO ==========
  matrizProductoResultado: MatrizProductoResultado[];

  // ========== DATOS PARA FUNNEL DE CONVERSIÓN ==========
  funnelConversion: FunnelStep[];

  // ========== DATOS POR MOTIVO DE RECHAZO ==========
  motivosRechazo: MotivoRechazo[];

  // ========== DATOS GEOGRÁFICOS ==========
  ventasPorRegion: VentasPorRegion[];

  // ========== TENDENCIA DE CONVERSIÓN ==========
  tendenciaConversion: TendenciaConversion[];

  // ========== PORTABILIDAD POR COMPAÑÍA CON TASA DE ÉXITO ==========
  portabilidadPorCompania: PortabilidadCompania[];
}

export interface VentasPorPeriodo {
  fecha: string;
  cantidad: number;
}

export interface VentasPorDiaProducto {
  fecha: string;
  portabilidad: number;
  recambio: number;
  captaFija: number;
  portas: number;
  altas: number;
  biometriaOnline: number;
  biometriaCalle: number;
}

export interface VentasPorCategoria {
  nombre: string;
  cantidad: number;
  porcentaje?: number;
}

export interface TopEjecutivo {
  nombre: string;
  cantidad: number;
  usuarioID: number;
  tasaConversion?: number;
}

export interface DistribucionResultado {
  resultado: ResultadoContacto | string;
  nombre: string;
  cantidad: number;
  porcentaje: number;
  color: string;
}

export interface MatrizProductoResultado {
  producto: TipoProducto | string;
  productoNombre: string;
  efectivos: number;
  noEfectivos: number;
  noContactos: number;
  total: number;
  tasaConversion: number;
}

export interface FunnelStep {
  paso: string;
  cantidad: number;
  porcentaje: number;
  color: string;
}

export interface MotivoRechazo {
  motivo: string;
  producto: TipoProducto | string;
  cantidad: number;
  porcentaje: number;
}

export interface VentasPorRegion {
  region: string;
  efectivos: number;
  total: number;
  tasaConversion: number;
}

export interface TendenciaConversion {
  fecha: string;
  tasaConversion: number;
  efectivos: number;
  totalGestiones: number;
}

export interface PortabilidadCompania {
  compania: string;
  intentos: number;
  efectivos: number;
  tasaExito: number;
}
