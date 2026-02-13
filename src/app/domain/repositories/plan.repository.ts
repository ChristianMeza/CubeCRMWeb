import { Signal } from '@angular/core';
import { Plan } from '../entities/plan.entity';

export abstract class PlanRepository {
  abstract planes: Signal<Plan[]>;
  abstract loading: Signal<boolean>;
  abstract error: Signal<string | null>;

  abstract getPlanes(): Promise<void>;
}
