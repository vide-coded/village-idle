import { useResearchStore } from '../store/researchStore';
import { BUILDING_RESEARCH_REQUIREMENTS, getBuildingCost } from '../config/buildings';
import type { BuildingType } from '../config/buildings';
import { getTechnologyById } from '../config/technologies';

/**
 * Building unlock and requirement checking utilities
 * 
 * This module provides functions to check if buildings are unlocked via research,
 * get requirement information, and filter buildings based on unlock status.
 */

/**
 * Check if a building is unlocked (available to build)
 * @param buildingId - The building type to check
 * @returns true if building is unlocked and can be built
 * 
 * @example
 * isBuildingUnlocked('wheat_farm') // true (no requirements)
 * isBuildingUnlocked('bakery') // true only if 'milling_tech' researched
 */
export function isBuildingUnlocked(buildingId: BuildingType): boolean {
  const requirement = BUILDING_RESEARCH_REQUIREMENTS[buildingId];
  
  // No requirement = always unlocked
  if (requirement === null) {
    return true;
  }
  
  // Check if required tech is unlocked
  const researchStore = useResearchStore.getState();
  return researchStore.isUnlocked(requirement);
}

/**
 * Get the tech requirement for a building
 * @param buildingId - The building type
 * @returns Tech ID required to unlock, or null if no requirement
 * 
 * @example
 * getBuildingRequirement('bakery') // 'milling_tech'
 * getBuildingRequirement('wheat_farm') // null
 */
export function getBuildingRequirement(buildingId: BuildingType): string | null {
  return BUILDING_RESEARCH_REQUIREMENTS[buildingId];
}

/**
 * Get human-readable tech name for a building requirement
 * @param buildingId - The building type
 * @returns Tech name or null if no requirement
 * 
 * @example
 * getRequirementName('bakery') // 'Techniques de Meunerie'
 * getRequirementName('wheat_farm') // null
 */
export function getRequirementName(buildingId: BuildingType): string | null {
  const requirement = BUILDING_RESEARCH_REQUIREMENTS[buildingId];
  
  if (requirement === null) {
    return null;
  }
  
  const tech = getTechnologyById(requirement);
  return tech?.name || requirement;
}

/**
 * Filter buildings by unlock status
 * @param buildings - Array of building definitions
 * @param showLocked - If true, includes locked buildings in result
 * @returns Filtered array of buildings
 * 
 * @example
 * const unlocked = filterBuildingsByUnlock(allBuildings, false)
 * const all = filterBuildingsByUnlock(allBuildings, true)
 */
export function filterBuildingsByUnlock<T extends { id: BuildingType }>(
  buildings: T[],
  showLocked: boolean = false
): T[] {
  if (showLocked) {
    return buildings;
  }
  
  return buildings.filter(building => isBuildingUnlocked(building.id));
}

/**
 * Get all unlocked buildings from a list
 * @param buildings - Array of building definitions
 * @returns Array of unlocked buildings only
 */
export function getUnlockedBuildings<T extends { id: BuildingType }>(buildings: T[]): T[] {
  return filterBuildingsByUnlock(buildings, false);
}

/**
 * Get all locked buildings from a list
 * @param buildings - Array of building definitions
 * @returns Array of locked buildings only
 */
export function getLockedBuildings<T extends { id: BuildingType }>(buildings: T[]): T[] {
  return buildings.filter(building => !isBuildingUnlocked(building.id));
}

/**
 * Check if a building can be built (unlocked AND resources available)
 * @param buildingId - The building type
 * @param resources - Current resource inventory
 * @param buildingLevel - The level to build (default 1)
 * @returns Object with canBuild flag and reason if false
 */
export function canBuildBuilding(
  buildingId: BuildingType,
  resources: Record<string, number>,
  buildingLevel: number = 1
): { canBuild: boolean; reason?: string } {
  // Check unlock requirement first
  if (!isBuildingUnlocked(buildingId)) {
    const requirement = getRequirementName(buildingId);
    return {
      canBuild: false,
      reason: requirement ? `Nécessite: ${requirement}` : 'Verrouillé'
    };
  }
  
  // Check resources
  const cost = getBuildingCost(buildingId, buildingLevel);
  
  for (const { resource, amount } of cost) {
    if ((resources[resource] || 0) < amount) {
      return {
        canBuild: false,
        reason: `Pas assez de ${resource}`
      };
    }
  }
  
  return { canBuild: true };
}
