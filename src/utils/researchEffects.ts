import { useResearchStore } from '../store/researchStore';
import type { ResourceType } from '../types/resources';
import { getTechnologyById } from '../config/technologies';

/**
 * Centralized research effect application
 * Handles all research-related bonuses, unlocks, and features
 */

/**
 * Get all active production bonuses
 * @returns Map of resource type to bonus multiplier (e.g., 0.1 = +10%)
 */
export function getProductionBonuses(): Record<ResourceType, number> {
  return useResearchStore.getState().getTechBonuses() as Record<ResourceType, number>;
}

/**
 * Apply research bonuses to a production value
 * @param baseProduction - Base production before bonuses
 * @param resourceType - Type of resource being produced
 * @returns Final production with all bonuses applied
 * @example
 * // With +10% wheat bonus:
 * applyProductionBonus(10, 'wheat') // Returns 11
 */
export function applyProductionBonus(
  baseProduction: number,
  resourceType: ResourceType
): number {
  const bonuses = getProductionBonuses();
  const bonus = bonuses[resourceType] || 0;
  
  const finalProduction = baseProduction * (1 + bonus);
  
  // Logging for debugging
  if (bonus > 0 && baseProduction > 0) {
    console.log(
      `🔬 Research Bonus Applied:`,
      `${resourceType} | Base: ${baseProduction.toFixed(2)} | ` +
      `Bonus: +${(bonus * 100).toFixed(0)}% | ` +
      `Final: ${finalProduction.toFixed(2)}`
    );
  }
  
  return finalProduction;
}

/**
 * Get a formatted description of active bonuses for a resource
 * @param resourceType - Type of resource
 * @returns Human-readable bonus description or null
 * @example
 * getBonusDescription('wheat') // Returns "+10% from Agriculture I"
 */
export function getBonusDescription(resourceType: ResourceType): string | null {
  const bonuses = getProductionBonuses();
  const bonus = bonuses[resourceType];
  
  if (!bonus || bonus === 0) return null;
  
  // Find which tech provides this bonus
  const unlockedTechs = useResearchStore.getState().unlockedTechs;
  
  const providingTechs = unlockedTechs
    .map(techId => getTechnologyById(techId))
    .filter(tech => tech !== undefined)
    .filter(tech => 
      tech!.effects.some(effect => 
        effect.type === 'production_bonus' && 
        effect.resource === resourceType
      )
    );
  
  if (providingTechs.length === 0) return null;
  
  const techNames = providingTechs.map(t => t!.name).join(', ');
  return `+${(bonus * 100).toFixed(0)}% from ${techNames}`;
}

/**
 * Calculate total bonus multiplier for display
 * @param resourceType - Type of resource
 * @returns Multiplier (1.0 = no bonus, 1.1 = +10%)
 */
export function getTotalBonusMultiplier(resourceType: ResourceType): number {
  const bonuses = getProductionBonuses();
  const bonus = bonuses[resourceType] || 0;
  return 1 + bonus;
}

/**
 * Get all resources that have active bonuses
 * @returns Array of resource types with active bonuses
 */
export function getResourcesWithBonuses(): ResourceType[] {
  const bonuses = getProductionBonuses();
  return Object.entries(bonuses)
    .filter(([, value]) => value > 0)
    .map(([resource]) => resource as ResourceType);
}

/**
 * Check if any research bonuses are active
 * @returns True if any bonuses are active
 */
export function hasAnyBonuses(): boolean {
  const bonuses = getProductionBonuses();
  return Object.values(bonuses).some(value => value > 0);
}
