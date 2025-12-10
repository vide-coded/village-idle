import type { ResourceType } from './resources';
import type { BuildingType } from '../config/buildings';

export interface ResourceAmount {
  resource: ResourceType; // FIXED: Was string
  amount: number;
}

export type TechEffect =
  | { type: 'unlock_building'; buildingId: BuildingType } // FIXED: Was string
  | { type: 'production_bonus'; resource: ResourceType; value: number } // FIXED: Was string
  | { type: 'unlock_feature'; feature: string } // Keep string for now (can be enum later)
  | { type: 'villager_capacity'; value: number }
  | { type: 'reduce_construction_time'; value: number };

export interface TechNode {
  id: string;
  name: string;
  description: string;
  cost: ResourceAmount[];
  duration: number; // Temps de recherche en secondes
  prerequisites: string[];
  effects: TechEffect[];
  tier: number; // For UI positioning
}

export interface ActiveResearch {
  techId: string;
  startTime: number;
  endTime: number;
}

export interface ResearchState {
  unlockedTechs: string[];
  activeResearch: ActiveResearch | null;
}
