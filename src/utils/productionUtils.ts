import type { Building } from '../types/building';
import type { Villager } from '../types/villager';
import type { ResourceType } from '../types/resources';
import type { ActivityType } from '../types/schedule';
import type { BuildingType } from '../config/buildings';
import { getBuildingDefinition } from '../config/buildings';
import { useGameStore } from '../store/gameStore';
import { hasInputResources } from './consumptionUtils';
import { applyProductionBonus } from './researchEffects';

/**
 * Calculate production efficiency based on villager stats and traits
 * Formula: BaseRate * LevelBonus * HappinessBonus * FatigueMalus * TraitBonus
 * NOTE: Research bonuses are applied separately in calculateProduction
 */
export function calculateEfficiency(villager: Villager, _building: Building, resourceType?: ResourceType): number {
    let efficiency = 1.0;

    // Level bonus: +5% per level above 1
    const levelBonus = 1 + ((villager.level - 1) * 0.05);
    efficiency *= levelBonus;

    // Happiness bonus: +10% if happiness > 80%
    if (villager.stats.happiness >= 80) {
        efficiency *= 1.1;
    }

    // Fatigue malus: -50% if fatigue > 80%
    if (villager.stats.fatigue >= 80) {
        efficiency *= 0.5;
    }
    // Additional malus: -100% (no production) if fatigue = 100%
    if (villager.stats.fatigue >= 100) {
        efficiency = 0;
    }

    // Trait modifiers
    if (villager.traits.includes('hardworking')) {
        efficiency *= 1.1; // +10% production
    }
    if (villager.traits.includes('lazy')) {
        efficiency *= 0.9; // -10% production
    }

    // Note: Research bonuses are applied in calculateProduction
    // to avoid confusion and double-application
    if (resourceType) {
        // Just for logging what efficiency we have before research bonus
        console.log(
            `⚙️ Base efficiency for ${resourceType}: ${efficiency.toFixed(2)} ` +
            `(level: ${villager.level}, happiness: ${villager.stats.happiness}, fatigue: ${villager.stats.fatigue})`
        );
    }

    return efficiency;
}

/**
 * Check if a building can produce resources
 * RG-002: Must have worker, worker must be working, storage not full
 */
export function canProduce(
    building: Building,
    villager: Villager | null,
    currentActivity: ActivityType | null
): boolean {
    // Must have a worker assigned
    if (!building.assignedVillagerId || !villager) {
        return false;
    }

    // Building must be active (not under construction)
    if (building.status !== 'active') {
        return false;
    }

    // Worker must be in 'work' activity (toggleable via debug settings)
    const debugSettings = useGameStore.getState().settings?.debug;
    const scheduleChecksEnabled = !debugSettings?.disableScheduleChecks;
    
    if (scheduleChecksEnabled && currentActivity !== 'work') {
        return false;
    } else if (!scheduleChecksEnabled && currentActivity !== 'work') {
        console.log('⚠️ DEBUG: Schedule checks disabled - villager working outside work hours');
    }

    // Building must be a production building
    const definition = getBuildingDefinition(building.type);
    const levelStats = definition.levels[building.level];
    if (!levelStats.productionRate) {
        return false; // Not a production building
    }
    
    // Check input resources for transformation buildings
    if (!hasInputResources(building)) {
        return false;
    }

    // Storage must not be full (if building has storage)
    if (building.storage) {
        if (building.storage.current >= building.storage.capacity) {
            return false; // Storage full
        }
    }

    return true;
}

/**
 * Calculate production amount for a time period
 * @param building The building producing
 * @param efficiency The efficiency multiplier
 * @param deltaTimeMs Time elapsed in milliseconds
 * @param resourceType Resource type being produced (required for research bonuses)
 * @returns Amount of resources produced (with research bonuses applied)
 */
export function calculateProduction(
    building: Building,
    efficiency: number,
    deltaTimeMs: number,
    resourceType?: ResourceType
): number {
    const definition = getBuildingDefinition(building.type);
    const levelStats = definition.levels[building.level];

    if (!levelStats.productionRate) {
        return 0;
    }

    // Convert production rate from per-hour to per-millisecond
    const baseRatePerMs = levelStats.productionRate / (60 * 60 * 1000);

    // Calculate base production (before research bonuses)
    const baseProduction = baseRatePerMs * deltaTimeMs * efficiency;

    // Apply research bonuses if resource type is provided
    if (resourceType) {
        const finalProduction = applyProductionBonus(baseProduction, resourceType);
        return finalProduction;
    }

    return baseProduction;
}

/**
 * Get the resource type produced by a building
 */
export function getProducedResource(building: Building): ResourceType | null {
    // Map building types to resources
    const resourceMap: Partial<Record<BuildingType, ResourceType>> = {
        wheat_farm: 'wheat',
        forest: 'wood',
        stone_mine: 'stone',
        well: 'water',
        bakery: 'bread',
        sawmill: 'planks',
    };

    return resourceMap[building.type] || null;
}

/**
 * Calculate XP gained from production
 * @param productionAmount Amount of resources produced
 * @returns XP to award to the villager
 */
export function calculateProductionXP(productionAmount: number): number {
    // Award 1 XP per 10 resources produced
    return Math.floor(productionAmount / 10);
}
