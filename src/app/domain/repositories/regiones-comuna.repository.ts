import { Signal } from '@angular/core';
import { RegionesComuna } from '../entities/regiones-comuna.entity';


export abstract class RegionesComunaRepository {
  abstract regiones: Signal<RegionesComuna[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;
  abstract getRegiones(): Promise<void>;
  abstract toggleRegionStatus(regionID: number, activo: boolean): Promise<void>;
}
