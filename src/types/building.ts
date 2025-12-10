import type { BuildingType } from '../config/buildings';
import type { ResourceType } from './resources';

export interface Building {
    id: string; // UUID
    type: BuildingType;
    level: number;
    position: { x: number; y: number }; // Global coordinates
    chunkId: string;
    storage?: {
        resource: ResourceType; // FIXED: Was string
        current: number;
        capacity: number;
        autoCollect?: boolean; // Auto-collect when full
    };
    status: 'building' | 'active' | 'paused';
    constructedAt: number; // timestamp
    buildCompletesAt?: number; // timestamp when construction completes

    // Production state
    assignedVillagerId: string | null; // Villager working here
    currentEfficiency: number; // Production efficiency multiplier (1.0 = 100%)
    lastProductionTick: number; // Last time production was calculated
}

export type { BuildingType };
