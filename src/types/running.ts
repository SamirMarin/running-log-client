export type DistanceUnit = 'km' | 'mi';

export interface Run {
  id: string;
  user_id: string;
  date: string;
  title: string;
  distance: number;
  unit: DistanceUnit;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface CreateRunRequest {
  date: string;
  title: string;
  distance: number;
  unit: DistanceUnit;
  description: string;
}

export interface UpdateRunRequest {
  date?: string;
  title?: string;
  distance?: number;
  unit?: DistanceUnit;
  description?: string;
}

export interface SummaryStats {
  total_km: number;
  last_7_days_km: number;
  this_month_km: number;
}

