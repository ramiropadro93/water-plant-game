export interface PlantState {
  id: string;
  name: string;
  healthLevel: number; // 0-24 (24 = perfect health, 0 = dead)
  lastWatered: Date;
  dailyWaterIntake: number; // vasos de agua del día actual
  totalWaterIntake: number; // vasos de agua totales
  isAlive: boolean;
  daysWithoutWater: number;
}

export type PlantHealthStatus = 
  | 'healthy'      // 0-5 vasos faltantes
  | 'slightly_dry' // 5-10 vasos faltantes (2 hojas secas)
  | 'dry'          // 10-15 vasos faltantes (4 hojas secas)
  | 'urgent'       // 15-20 vasos faltantes (urgencia hídrica)
  | 'dying'        // 20-24 vasos faltantes (moribunda)
  | 'dead';        // 24+ vasos faltantes (muerta)

export interface WaterLog {
  id: string;
  dateKey: string; // YYYY-MM-DD
  glasses: number;
  timestamp: string; // ISO string
}

export interface DailyRecord {
  dateKey: string; // YYYY-MM-DD
  totalGlasses: number;
}

export interface PersistedState {
  plant: PlantState;
  history: Record<string, DailyRecord>; // by dateKey
}

export interface GameStats {
  totalGlassesToday: number;
  targetGlasses: number;
  currentTime: Date;
  plantStatus: PlantHealthStatus;
  daysAlive: number;
}
