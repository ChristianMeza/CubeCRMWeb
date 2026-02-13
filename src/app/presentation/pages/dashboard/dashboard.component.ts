import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgApexchartsModule } from 'ng-apexcharts';
import { NgSelectModule } from '@ng-select/ng-select';
import { LucideAngularModule } from 'lucide-angular';
import { APP_ICONS } from '../../../core/config/icons.config';
import { GetDashboardStatsUseCase, GetDashboardStatsByUsuarioUseCase } from '../../../domain/use-cases/dashboard.use-cases';
import { DashboardStats, DashboardFiltros, TipoFiltro } from '../../../domain/models/dashboard-stats.model';
import { DashboardRepository } from '../../../domain/repositories/dashboard.repository';
import { AuthRepository } from '../../../domain/repositories/auth.repository';
import { SpinnerComponent } from '../../components/spinner/spinner';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexYAxis,
  ApexTitleSubtitle,
  ApexLegend,
  ApexFill,
  ApexTooltip,
  ApexPlotOptions,
  ApexResponsive,
  ApexNonAxisChartSeries,
  ApexGrid,
  ApexMarkers
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  yaxis: ApexYAxis;
  title: ApexTitleSubtitle;
  legend: ApexLegend;
  fill: ApexFill;
  tooltip: ApexTooltip;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
  labels: string[];
  colors: string[];
  grid: ApexGrid;
  markers: ApexMarkers;
};

export type PieChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  legend: ApexLegend;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgApexchartsModule,
    NgSelectModule,
    LucideAngularModule,
    SpinnerComponent
  ],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  // Icons
  readonly TrendingUp = APP_ICONS.TrendingUp;
  readonly ShoppingCart = APP_ICONS.ShoppingCart;
  readonly Clock = APP_ICONS.Clock;
  readonly Users = APP_ICONS.Users;
  readonly RefreshCw = APP_ICONS.RefreshCw;
  readonly Target = APP_ICONS.Target;
  readonly Phone = APP_ICONS.Phone;
  readonly PhoneOff = APP_ICONS.PhoneOff;
  readonly CheckCircle = APP_ICONS.CheckCircle;
  readonly XCircle = APP_ICONS.XCircle;
  readonly Zap = APP_ICONS.Zap;
  readonly MapPin = APP_ICONS.MapPin;
  readonly Star = APP_ICONS.Star;
  readonly BarChart3 = APP_ICONS.BarChart3;
  readonly BarChart2 = APP_ICONS.BarChart2;
  readonly CalendarX2 = APP_ICONS.CalendarX2;
  readonly Calendar = APP_ICONS.Calendar;

  // Signals
  stats = signal<DashboardStats | null>(null);
  isLoading = signal(true);

  // Filtros
  selectedTipoFiltro = signal<TipoFiltro>('mes');
  selectedAnio = signal(new Date().getFullYear());
  selectedMes = signal(new Date().getMonth() + 1);
  selectedSemana = signal(1);
  selectedDia = signal(new Date().getDate());

  // Opciones para selectores
  tiposFiltro: { value: TipoFiltro; label: string }[] = [
    { value: 'dia', label: 'Día' },
    { value: 'semana', label: 'Semana' },
    { value: 'mes', label: 'Mes' },
    { value: 'anio', label: 'Año' }
  ];

  anios: number[] = [];
  meses = [
    { value: 1, label: 'Enero' },
    { value: 2, label: 'Febrero' },
    { value: 3, label: 'Marzo' },
    { value: 4, label: 'Abril' },
    { value: 5, label: 'Mayo' },
    { value: 6, label: 'Junio' },
    { value: 7, label: 'Julio' },
    { value: 8, label: 'Agosto' },
    { value: 9, label: 'Septiembre' },
    { value: 10, label: 'Octubre' },
    { value: 11, label: 'Noviembre' },
    { value: 12, label: 'Diciembre' }
  ];

  semanas = [
    { value: 1, label: 'Semana 1' },
    { value: 2, label: 'Semana 2' },
    { value: 3, label: 'Semana 3' },
    { value: 4, label: 'Semana 4' },
    { value: 5, label: 'Semana 5' }
  ];

  dias: number[] = [];

  // Computed para mostrar/ocultar selectores según tipo de filtro
  showMesSelector = computed(() => ['dia', 'semana', 'mes'].includes(this.selectedTipoFiltro()));
  showSemanaSelector = computed(() => this.selectedTipoFiltro() === 'semana');
  showDiaSelector = computed(() => this.selectedTipoFiltro() === 'dia');

  // Rol del usuario: true si es Admin (1), Supervisor (2) o Coordinador (4)
  // Estos roles ven metricas globales, los ejecutivos (3) solo ven sus propias metricas
  canViewGlobalMetrics = computed(() => {
    const user = this.authRepo.user();
    return user ? [1, 2, 4].includes(user.rolID) : false;
  });

  // Chart Options
  areaChartOptions!: Partial<ChartOptions>;
  barChartOptions!: Partial<ChartOptions>;
  resultadosDonutOptions!: Partial<PieChartOptions>;
  productosBarOptions!: Partial<ChartOptions>;
  ventasPorTipoOptions!: Partial<PieChartOptions>;
  ventasPorCompaniaOptions!: Partial<PieChartOptions>;
  heatmapOptions!: Partial<ChartOptions>;
  funnelOptions!: Partial<ChartOptions>;
  tendenciaOptions!: Partial<ChartOptions>;
  regionBarOptions!: Partial<ChartOptions>;
  motivosTreemapOptions!: Partial<ChartOptions>;
  portabilidadCompaniaOptions!: Partial<ChartOptions>;

  constructor(
    private getDashboardStatsUseCase: GetDashboardStatsUseCase,
    private getDashboardStatsByUsuarioUseCase: GetDashboardStatsByUsuarioUseCase,
    public dashboardRepo: DashboardRepository,
    private authRepo: AuthRepository
  ) {
    // Generar años (desde 2024 hasta el año actual + 1)
    const currentYear = new Date().getFullYear();
    for (let year = 2024; year <= currentYear + 1; year++) {
      this.anios.push(year);
    }
    // Generar días (1-31)
    for (let day = 1; day <= 31; day++) {
      this.dias.push(day);
    }
  }

  ngOnInit(): void {
    this.loadDashboardStats();
  }

  loadDashboardStats(): void {
    this.isLoading.set(true);
    const user = this.authRepo.user();

    const tipoFiltro = this.selectedTipoFiltro();
    const filtros: DashboardFiltros = {
      tipoFiltro: tipoFiltro,
      anio: this.selectedAnio()
    };

    // Agregar mes si es necesario
    if (['dia', 'semana', 'mes'].includes(tipoFiltro)) {
      filtros.mes = this.selectedMes();
    }

    // Agregar semana si es filtro por semana
    if (tipoFiltro === 'semana') {
      filtros.semana = this.selectedSemana();
    }

    // Agregar día si es filtro por día
    if (tipoFiltro === 'dia') {
      filtros.dia = this.selectedDia();
    }

    const stats$ = this.canViewGlobalMetrics()
      ? this.getDashboardStatsUseCase.execute(filtros)
      : this.getDashboardStatsByUsuarioUseCase.execute(user!.usuarioID, filtros);

    stats$.subscribe({
      next: (data) => {
        this.stats.set(data);
        this.initCharts(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading dashboard stats:', err);
        this.isLoading.set(false);
      }
    });
  }

  onFiltroChange(): void {
    this.loadDashboardStats();
  }

  refreshData(): void {
    this.loadDashboardStats();
  }

  getProductoEstrellaNombre(producto: string): string {
    const nombres: Record<string, string> = {
      'portabilidad': 'Portabilidad',
      'recambio': 'Recambio',
      'capta-fija': 'Capta Fija'
    };
    return nombres[producto] || producto;
  }

  getMesNombre(mes: number): string {
    return this.meses.find(m => m.value === mes)?.label || '';
  }

  // Signals para controlar visibilidad de gráficos
  hasVentasPorPeriodo = signal(false);
  hasDistribucionResultados = signal(false);
  hasVentasPorProducto = signal(false);
  hasVentasPorTipo = signal(false);
  hasVentasPorCompania = signal(false);
  hasMatrizProductoResultado = signal(false);
  hasFunnelConversion = signal(false);
  hasTendenciaConversion = signal(false);
  hasVentasPorRegion = signal(false);
  hasPortabilidadPorCompania = signal(false);
  hasTopEjecutivos = signal(false);
  hasMotivosRechazo = signal(false);

  private hasData(arr: any[] | undefined): boolean {
    if (!arr || arr.length === 0) return false;
    // Verificar que al menos un elemento tenga cantidad > 0
    return arr.some(item =>
      (item.cantidad && item.cantidad > 0) ||
      (item.efectivos && item.efectivos > 0) ||
      (item.total && item.total > 0) ||
      (item.intentos && item.intentos > 0)
    );
  }

  private initCharts(data: DashboardStats): void {
    if (!data) return;

    // Resetear visibilidad
    this.hasVentasPorPeriodo.set(false);
    this.hasDistribucionResultados.set(false);
    this.hasVentasPorProducto.set(false);
    this.hasVentasPorTipo.set(false);
    this.hasVentasPorCompania.set(false);
    this.hasMatrizProductoResultado.set(false);
    this.hasFunnelConversion.set(false);
    this.hasTendenciaConversion.set(false);
    this.hasVentasPorRegion.set(false);
    this.hasPortabilidadPorCompania.set(false);
    this.hasTopEjecutivos.set(false);
    this.hasMotivosRechazo.set(false);

    if (this.hasData(data.ventasPorPeriodo)) {
      this.initAreaChart(data);
      this.hasVentasPorPeriodo.set(true);
    }
    if (this.hasData(data.distribucionResultados)) {
      this.initResultadosDonut(data);
      this.hasDistribucionResultados.set(true);
    }
    if (this.hasData(data.ventasPorProducto)) {
      this.initProductosBar(data);
      this.hasVentasPorProducto.set(true);
    }
    if (this.hasData(data.ventasPorTipo)) {
      this.initVentasPorTipo(data);
      this.hasVentasPorTipo.set(true);
    }
    if (this.hasData(data.ventasPorCompania)) {
      this.initVentasPorCompania(data);
      this.hasVentasPorCompania.set(true);
    }
    if (this.hasData(data.matrizProductoResultado)) {
      this.initHeatmap(data);
      this.hasMatrizProductoResultado.set(true);
    }
    if (this.hasData(data.funnelConversion)) {
      this.initFunnel(data);
      this.hasFunnelConversion.set(true);
    }
    if (this.hasData(data.tendenciaConversion)) {
      this.initTendencia(data);
      this.hasTendenciaConversion.set(true);
    }
    if (this.hasData(data.ventasPorRegion)) {
      this.initRegionBar(data);
      this.hasVentasPorRegion.set(true);
    }
    if (this.hasData(data.portabilidadPorCompania)) {
      this.initPortabilidadCompania(data);
      this.hasPortabilidadPorCompania.set(true);
    }
    if (this.hasData(data.topEjecutivos)) {
      this.initBarChart(data);
      this.hasTopEjecutivos.set(true);
    }
    if (this.hasData(data.motivosRechazo)) {
      this.initMotivosChart(data);
      this.hasMotivosRechazo.set(true);
    }
  }

  private initAreaChart(data: DashboardStats): void {
    this.areaChartOptions = {
      series: [
        {
          name: 'Ventas Efectivas',
          data: data.ventasPorPeriodo.map(v => v.cantidad)
        }
      ],
      chart: {
        type: 'area',
        height: 280,
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      colors: ['#10B981'],
      dataLabels: { enabled: false },
      stroke: {
        curve: 'smooth',
        width: 3
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.5,
          opacityTo: 0.1,
          stops: [0, 90, 100]
        }
      },
      xaxis: {
        categories: data.ventasPorPeriodo.map(v => v.fecha),
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      yaxis: {
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      tooltip: {
        theme: 'light',
        y: { formatter: (val: number) => `${val} ventas` }
      },
      grid: { borderColor: '#e2e8f0', strokeDashArray: 4 }
    };
  }

  private initResultadosDonut(data: DashboardStats): void {
    this.resultadosDonutOptions = {
      series: data.distribucionResultados.map(r => r.cantidad),
      chart: {
        type: 'donut',
        height: 320
      },
      labels: data.distribucionResultados.map(r => r.nombre),
      colors: data.distribucionResultados.map(r => r.color),
      legend: {
        position: 'bottom',
        fontSize: '12px'
      },
      dataLabels: {
        enabled: true,
        formatter: (val: number) => `${val.toFixed(0)}%`
      },
      plotOptions: {
        pie: {
          donut: {
            size: '70%',
            labels: {
              show: true,
              name: { show: true, fontSize: '14px' },
              value: { show: true, fontSize: '20px', fontWeight: 700 },
              total: {
                show: true,
                label: 'Total Gestiones',
                fontSize: '12px',
                formatter: () => data.totalGestiones.toString()
              }
            }
          }
        }
      },
      responsive: [
        { breakpoint: 480, options: { chart: { width: 300 }, legend: { position: 'bottom' } } }
      ]
    };
  }

  private initProductosBar(data: DashboardStats): void {
    this.productosBarOptions = {
      series: [
        {
          name: 'Ventas',
          data: data.ventasPorProducto.map(p => p.cantidad)
        }
      ],
      chart: {
        type: 'bar',
        height: 280,
        toolbar: { show: false }
      },
      colors: ['#019DF4', '#10B981', '#8B5CF6'],
      plotOptions: {
        bar: {
          borderRadius: 8,
          horizontal: false,
          columnWidth: '55%',
          distributed: true
        }
      },
      dataLabels: {
        enabled: true,
        style: { fontSize: '14px', colors: ['#fff'] },
        formatter: (val: number) => val.toString()
      },
      xaxis: {
        categories: data.ventasPorProducto.map(p => p.nombre),
        labels: { style: { colors: '#64748b', fontSize: '12px' } }
      },
      yaxis: {
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      legend: { show: false },
      tooltip: {
        theme: 'light',
        y: { formatter: (val: number) => `${val} ventas` }
      },
      grid: { borderColor: '#e2e8f0', strokeDashArray: 4 }
    };
  }

  private initVentasPorTipo(data: DashboardStats): void {
    this.ventasPorTipoOptions = {
      series: data.ventasPorTipo.map(t => t.cantidad),
      chart: {
        type: 'donut',
        height: 280
      },
      labels: data.ventasPorTipo.map(t => t.nombre),
      colors: ['#8B5CF6', '#06B6D4', '#10B981'],
      legend: {
        position: 'bottom',
        fontSize: '12px'
      },
      dataLabels: {
        enabled: true,
        formatter: (val: number) => `${val.toFixed(0)}%`
      },
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: true,
              name: { show: true, fontSize: '12px' },
              value: { show: true, fontSize: '18px', fontWeight: 700 },
              total: {
                show: true,
                label: 'Total',
                fontSize: '11px',
                formatter: () => data.ventasPorTipo.reduce((acc, t) => acc + t.cantidad, 0).toString()
              }
            }
          }
        }
      },
      responsive: [
        { breakpoint: 480, options: { chart: { width: 280 }, legend: { position: 'bottom' } } }
      ]
    };
  }

  private initVentasPorCompania(data: DashboardStats): void {
    this.ventasPorCompaniaOptions = {
      series: data.ventasPorCompania.map(c => c.cantidad),
      chart: {
        type: 'donut',
        height: 280
      },
      labels: data.ventasPorCompania.map(c => c.nombre),
      colors: ['#EF4444', '#3B82F6', '#F59E0B', '#10B981', '#8B5CF6'],
      legend: {
        position: 'bottom',
        fontSize: '12px'
      },
      dataLabels: {
        enabled: true,
        formatter: (val: number) => `${val.toFixed(0)}%`
      },
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: true,
              name: { show: true, fontSize: '12px' },
              value: { show: true, fontSize: '18px', fontWeight: 700 },
              total: {
                show: true,
                label: 'Total',
                fontSize: '11px',
                formatter: () => data.ventasPorCompania.reduce((acc, c) => acc + c.cantidad, 0).toString()
              }
            }
          }
        }
      },
      responsive: [
        { breakpoint: 480, options: { chart: { width: 280 }, legend: { position: 'bottom' } } }
      ]
    };
  }

  private initHeatmap(data: DashboardStats): void {
    this.heatmapOptions = {
      series: [
        {
          name: 'Efectivo',
          data: data.matrizProductoResultado.map(m => ({
            x: m.productoNombre,
            y: m.efectivos
          }))
        },
        {
          name: 'No Efectivo',
          data: data.matrizProductoResultado.map(m => ({
            x: m.productoNombre,
            y: m.noEfectivos
          }))
        },
        {
          name: 'No Contacto',
          data: data.matrizProductoResultado.map(m => ({
            x: m.productoNombre,
            y: m.noContactos
          }))
        }
      ],
      chart: {
        type: 'heatmap',
        height: 280,
        toolbar: { show: false }
      },
      plotOptions: {
        heatmap: {
          shadeIntensity: 0.5,
          colorScale: {
            ranges: [
              { from: 0, to: 10, color: '#FEE2E2', name: 'Bajo' },
              { from: 11, to: 25, color: '#FCD34D', name: 'Medio' },
              { from: 26, to: 50, color: '#10B981', name: 'Alto' },
              { from: 51, to: 100, color: '#059669', name: 'Muy Alto' }
            ]
          }
        }
      },
      dataLabels: {
        enabled: true,
        style: { fontSize: '12px', colors: ['#1f2937'] }
      },
      xaxis: {
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      tooltip: { theme: 'light' }
    };
  }

  private initFunnel(data: DashboardStats): void {
    this.funnelOptions = {
      series: [
        {
          name: 'Cantidad',
          data: data.funnelConversion.map(f => f.cantidad)
        }
      ],
      chart: {
        type: 'bar',
        height: 280,
        toolbar: { show: false }
      },
      plotOptions: {
        bar: {
          borderRadius: 4,
          horizontal: true,
          barHeight: '70%',
          distributed: true,
          isFunnel: true
        }
      },
      colors: data.funnelConversion.map(f => f.color),
      dataLabels: {
        enabled: true,
        formatter: (val: number, opts: any) => {
          const step = data.funnelConversion[opts.dataPointIndex];
          return `${val} (${step.porcentaje}%)`;
        },
        style: { fontSize: '12px', colors: ['#fff'] },
        dropShadow: { enabled: false }
      },
      xaxis: {
        categories: data.funnelConversion.map(f => f.paso),
        labels: { show: false }
      },
      yaxis: {
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      legend: { show: false },
      tooltip: { theme: 'light' }
    };
  }

  private initTendencia(data: DashboardStats): void {
    this.tendenciaOptions = {
      series: [
        {
          name: 'Tasa de Conversion',
          data: data.tendenciaConversion.map(t => t.tasaConversion)
        }
      ],
      chart: {
        type: 'line',
        height: 280,
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      colors: ['#8B5CF6'],
      stroke: {
        curve: 'smooth',
        width: 3
      },
      markers: {
        size: 5,
        colors: ['#8B5CF6'],
        strokeColors: '#fff',
        strokeWidth: 2
      },
      dataLabels: {
        enabled: true,
        formatter: (val: number) => `${val}%`,
        style: { fontSize: '11px' }
      },
      xaxis: {
        categories: data.tendenciaConversion.map(t => t.fecha),
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      yaxis: {
        min: 0,
        max: 100,
        labels: {
          style: { colors: '#64748b', fontSize: '11px' },
          formatter: (val: number) => `${val}%`
        }
      },
      tooltip: {
        theme: 'light',
        y: { formatter: (val: number) => `${val}%` }
      },
      grid: { borderColor: '#e2e8f0', strokeDashArray: 4 }
    };
  }

  private initRegionBar(data: DashboardStats): void {
    this.regionBarOptions = {
      series: [
        {
          name: 'Efectivos',
          data: data.ventasPorRegion.map(r => r.efectivos)
        },
        {
          name: 'No Efectivos',
          data: data.ventasPorRegion.map(r => r.total - r.efectivos)
        }
      ],
      chart: {
        type: 'bar',
        height: 280,
        stacked: true,
        toolbar: { show: false }
      },
      colors: ['#10B981', '#F59E0B'],
      plotOptions: {
        bar: {
          horizontal: true,
          borderRadius: 4,
          barHeight: '60%'
        }
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: data.ventasPorRegion.map(r => r.region),
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      yaxis: {
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      legend: {
        position: 'top',
        horizontalAlign: 'left',
        fontSize: '12px'
      },
      tooltip: { theme: 'light' },
      grid: { borderColor: '#e2e8f0', strokeDashArray: 4 }
    };
  }

  private initPortabilidadCompania(data: DashboardStats): void {
    this.portabilidadCompaniaOptions = {
      series: [
        {
          name: 'Intentos',
          data: data.portabilidadPorCompania.map(p => p.intentos)
        },
        {
          name: 'Efectivos',
          data: data.portabilidadPorCompania.map(p => p.efectivos)
        }
      ],
      chart: {
        type: 'bar',
        height: 280,
        toolbar: { show: false }
      },
      colors: ['#94A3B8', '#10B981'],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '60%',
          borderRadius: 4
        }
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: data.portabilidadPorCompania.map(p => p.compania),
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      yaxis: {
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      legend: {
        position: 'top',
        horizontalAlign: 'left',
        fontSize: '12px'
      },
      tooltip: {
        theme: 'light',
        shared: true,
        intersect: false
      },
      grid: { borderColor: '#e2e8f0', strokeDashArray: 4 }
    };
  }

  private initBarChart(data: DashboardStats): void {
    if (data.topEjecutivos.length === 0) return;

    this.barChartOptions = {
      series: [
        {
          name: 'Ventas',
          data: data.topEjecutivos.map(e => e.cantidad)
        }
      ],
      chart: {
        type: 'bar',
        height: 280,
        toolbar: { show: false }
      },
      colors: ['#019DF4'],
      plotOptions: {
        bar: {
          borderRadius: 6,
          horizontal: false,
          columnWidth: '60%',
          distributed: true
        }
      },
      dataLabels: {
        enabled: true,
        style: { fontSize: '12px', colors: ['#fff'] }
      },
      xaxis: {
        categories: data.topEjecutivos.map(e => e.nombre.split(' ')[0]),
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      yaxis: {
        labels: { style: { colors: '#64748b', fontSize: '11px' } }
      },
      legend: { show: false },
      tooltip: {
        theme: 'light',
        y: { formatter: (val: number) => `${val} ventas` }
      },
      grid: { borderColor: '#e2e8f0', strokeDashArray: 4 }
    };
  }

  private initMotivosChart(data: DashboardStats): void {
    this.motivosTreemapOptions = {
      series: [
        {
          name: 'Motivos',
          data: data.motivosRechazo.map(m => ({
            x: m.motivo,
            y: m.cantidad
          }))
        }
      ],
      chart: {
        type: 'treemap',
        height: 280,
        toolbar: { show: false }
      },
      colors: ['#EF4444', '#F59E0B', '#FBBF24', '#FCD34D', '#FDE68A', '#FEF3C7'],
      plotOptions: {
        treemap: {
          distributed: true,
          enableShades: false
        }
      },
      dataLabels: {
        enabled: true,
        style: { fontSize: '12px' },
        formatter: (text: string, op: any) => {
          return `${text}: ${op.value}`;
        }
      },
      legend: { show: false },
      tooltip: { theme: 'light' }
    };
  }
}
