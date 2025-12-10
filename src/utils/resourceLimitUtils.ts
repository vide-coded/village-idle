import type { Building } from '../types/building';
import { getBuildingDefinition } from '../config/buildings';
import type { ResourceType } from '../types/resources';
import { RESOURCES } from '../types/resources';

/**
 * Calculate total storage capacity for a resource type
 * Pure function - no store imports!
 */
export function calculateStorageCapacity(
  buildings: Building[],
  resourceType: ResourceType
): number {
  const baseLimit = RESOURCES[resourceType].baseLimit;
  let capacity = baseLimit;
  
  for (const building of buildings) {
    const definition = getBuildingDefinition(building.type);
    
    if (definition.category === 'storage') {
      const levelStats = definition.levels[building.level];
      
      if (levelStats.storageCapacity) {
        // Apply storage based on building type
        if (building.type === 'warehouse') {
          // Warehouse stores all resources
          capacity += levelStats.storageCapacity;
        } else if (building.type === 'silo') {
          // Silo only stores wheat and bread
          if (resourceType === 'wheat' || resourceType === 'bread') {
            capacity += levelStats.storageCapacity;
          }
        }
        // Add more specialized storage buildings here as needed
      }
    }
  }
  
  return capacity;
}

/**
 * Calculate limits for all resource types
 */
export function calculateAllResourceLimits(
  buildings: Building[]
): Record<ResourceType, number> {
  const resourceTypes = Object.keys(RESOURCES) as ResourceType[];
  
  const limits: Partial<Record<ResourceType, number>> = {};
  
  for (const resourceType of resourceTypes) {
    limits[resourceType] = calculateStorageCapacity(buildings, resourceType);
  }
  
  return limits as Record<ResourceType, number>;
}
