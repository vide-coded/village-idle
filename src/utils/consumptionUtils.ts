import type { Building } from '../types/building';
import type { ResourceType } from '../types/resources';
import { useResourceStore } from '../store/resourceStore';
import { useGameStore } from '../store/gameStore';
import { getBuildingDefinition } from '../config/buildings';

/**
 * Check if building has enough input resources for production
 */
export function hasInputResources(building: Building): boolean {
    const definition = getBuildingDefinition(building.type);
    const levelStats = definition.levels[building.level];
    
    if (!levelStats.consumption) {
        return true; // No consumption required (basic production building)
    }
    
    const resourceStore = useResourceStore.getState();
    
    // Check each required input
    for (const { resource, amount } of levelStats.consumption) {
        const available = resourceStore.inventory[resource];
        
        // Need at least 1 second worth of production input
        const perSecondAmount = amount / 3600;
        
        if (available < perSecondAmount) {
            return false;
        }
    }
    
    return true;
}

/**
 * Calculate how much we can produce based on available inputs
 * Returns scale factor (0.0 to 1.0)
 */
export function getProductionLimitFromInputs(
    building: Building,
    deltaTimeMs: number,
    efficiency: number
): number {
    const definition = getBuildingDefinition(building.type);
    const levelStats = definition.levels[building.level];
    
    if (!levelStats.consumption) {
        return 1.0; // No limits
    }
    
    // Check if debug mode disables consumption
    const debugSettings = useGameStore.getState().settings?.debug;
    if (debugSettings?.disableResourceConsumption) {
        console.log('⚠️ DEBUG: Resource consumption disabled');
        return 1.0;
    }
    
    const resourceStore = useResourceStore.getState();
    let minScaleFactor = 1.0;
    
    for (const { resource, amount } of levelStats.consumption) {
        const consumptionRate = amount / (60 * 60 * 1000); // Per millisecond
        const required = consumptionRate * deltaTimeMs * efficiency;
        const available = resourceStore.inventory[resource];
        
        if (available < required) {
            // Scale down production based on available resources
            const scaleFactor = available / required;
            minScaleFactor = Math.min(minScaleFactor, scaleFactor);
        }
    }
    
    return minScaleFactor;
}

/**
 * Consume input resources for production
 * Returns true if resources were consumed successfully
 */
export function consumeInputResources(
    building: Building,
    deltaTimeMs: number,
    efficiency: number,
    productionScale: number
): boolean {
    const definition = getBuildingDefinition(building.type);
    const levelStats = definition.levels[building.level];
    
    if (!levelStats.consumption) {
        return true; // No consumption needed
    }
    
    // Check debug mode
    const debugSettings = useGameStore.getState().settings?.debug;
    if (debugSettings?.disableResourceConsumption) {
        return true; // Bypass consumption
    }
    
    const resourceStore = useResourceStore.getState();
    
    // Consume each input
    for (const { resource, amount } of levelStats.consumption) {
        const consumptionRate = amount / (60 * 60 * 1000); // Per millisecond
        const toConsume = consumptionRate * deltaTimeMs * efficiency * productionScale;
        
        if (toConsume > 0) {
            resourceStore.removeResource(resource as ResourceType, toConsume);
            console.log(`  📥 Consumed ${toConsume.toFixed(2)} ${resource}`);
        }
    }
    
    return true;
}
