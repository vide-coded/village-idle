import type { ResourceType } from '../types/resources';

export type BuildingType =
    | 'wheat_farm' | 'forest' | 'stone_mine' | 'well' // Production
    | 'bakery' | 'sawmill' // Transformation
    | 'warehouse' | 'silo' // Storage
    | 'house_small' | 'house_medium' // Residential
    | 'plaza'; // Social

export type BuildingCategory = 'production' | 'transformation' | 'storage' | 'residential' | 'social';

export interface BuildingLevelStats {
    cost: { resource: ResourceType; amount: number }[];
    productionRate?: number; // per hour
    consumption?: { resource: ResourceType; amount: number }[]; // per hour (input resources)
    consumptionRatio?: number; // Input:Output ratio (default 1.0)
    storageCapacity?: number;
    residentCapacity?: number;
    buildTime: number; // seconds
}

export interface BuildingDefinition {
    id: BuildingType;
    name: string;
    description: string;
    category: BuildingCategory;
    width: number; // 1 for MVP
    height: number; // 1 for MVP
    emoji: string; // Visual representation
    levels: {
        [level: number]: BuildingLevelStats;
    };
}

// Building Definitions Database
export const BUILDINGS: Record<BuildingType, BuildingDefinition> = {
    // ========== PRODUCTION BUILDINGS ==========
    wheat_farm: {
        id: 'wheat_farm',
        name: 'Wheat Farm',
        description: 'Produces wheat for your village',
        category: 'production',
        width: 1,
        height: 1,
        emoji: '🌾',
        levels: {
            1: {
                cost: [{ resource: 'wood', amount: 10 }],
                productionRate: 360, // 1 wheat per 10 seconds (360/hour)
                buildTime: 5,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 20 },
                    { resource: 'stone', amount: 10 },
                ],
                productionRate: 720, // 2 per 10 seconds
                buildTime: 10,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 40 },
                    { resource: 'stone', amount: 20 },
                ],
                productionRate: 1440, // 4 per 10 seconds
                buildTime: 15,
            },
        },
    },

    forest: {
        id: 'forest',
        name: 'Logging Camp',
        description: 'Chops wood from nearby trees',
        category: 'production',
        width: 1,
        height: 1,
        emoji: '🌲',
        levels: {
            1: {
                cost: [{ resource: 'wood', amount: 5 }],
                productionRate: 360, // 1 wood per 10 seconds
                buildTime: 3,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 15 },
                    { resource: 'stone', amount: 5 },
                ],
                productionRate: 720, // 2 per 10 seconds
                buildTime: 8,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 30 },
                    { resource: 'stone', amount: 15 },
                ],
                productionRate: 1440, // 4 per 10 seconds
                buildTime: 12,
            },
        },
    },

    stone_mine: {
        id: 'stone_mine',
        name: 'Stone Quarry',
        description: 'Extracts stone from the earth',
        category: 'production',
        width: 1,
        height: 1,
        emoji: '⛏️',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 15 },
                ],
                productionRate: 360, // 1 stone per 10 seconds
                buildTime: 8,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 25 },
                    { resource: 'stone', amount: 10 },
                ],
                productionRate: 720, // 2 per 10 seconds
                buildTime: 12,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 40 },
                    { resource: 'stone', amount: 25 },
                ],
                productionRate: 1440, // 4 per 10 seconds
                buildTime: 18,
            },
        },
    },

    well: {
        id: 'well',
        name: 'Well',
        description: 'Provides fresh water for the village',
        category: 'production',
        width: 1,
        height: 1,
        emoji: '🚰',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 8 },
                    { resource: 'stone', amount: 5 },
                ],
                productionRate: 360, // 1 water per 10 seconds
                buildTime: 6,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 15 },
                    { resource: 'stone', amount: 15 },
                ],
                productionRate: 720, // 2 per 10 seconds
                buildTime: 10,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 25 },
                    { resource: 'stone', amount: 30 },
                ],
                productionRate: 1440, // 4 per 10 seconds
                buildTime: 15,
            },
        },
    },

    // ========== TRANSFORMATION BUILDINGS ==========
    bakery: {
        id: 'bakery',
        name: 'Bakery',
        description: 'Transforms wheat into bread',
        category: 'transformation',
        width: 1,
        height: 1,
        emoji: '🥖',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 20 },
                    { resource: 'stone', amount: 10 },
                ],
                productionRate: 360, // 1 bread per 10 seconds (consumes wheat)
                consumption: [
                    { resource: 'wheat', amount: 360 } // 1:1 ratio - 1 wheat -> 1 bread
                ],
                consumptionRatio: 1.0,
                buildTime: 10,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 35 },
                    { resource: 'stone', amount: 20 },
                ],
                productionRate: 720, // 2 per 10 seconds
                consumption: [
                    { resource: 'wheat', amount: 720 }
                ],
                consumptionRatio: 1.0,
                buildTime: 15,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 50 },
                    { resource: 'stone', amount: 35 },
                ],
                productionRate: 1440, // 4 per 10 seconds
                consumption: [
                    { resource: 'wheat', amount: 1440 }
                ],
                consumptionRatio: 1.0,
                buildTime: 20,
            },
        },
    },

    sawmill: {
        id: 'sawmill',
        name: 'Sawmill',
        description: 'Processes raw wood into planks (2:1 ratio)',
        category: 'transformation',
        width: 1,
        height: 1,
        emoji: '🪚',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 25 },
                    { resource: 'stone', amount: 15 },
                ],
                productionRate: 360, // 1 plank per 10 seconds
                consumption: [
                    { resource: 'wood', amount: 720 } // 2:1 ratio - 2 wood -> 1 plank
                ],
                consumptionRatio: 0.5,
                buildTime: 12,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 40 },
                    { resource: 'stone', amount: 25 },
                ],
                productionRate: 720, // 2 per 10 seconds
                consumption: [
                    { resource: 'wood', amount: 1440 }
                ],
                consumptionRatio: 0.5,
                buildTime: 18,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 60 },
                    { resource: 'stone', amount: 40 },
                ],
                productionRate: 1440, // 4 per 10 seconds
                consumption: [
                    { resource: 'wood', amount: 2880 }
                ],
                consumptionRatio: 0.5,
                buildTime: 25,
            },
        },
    },

    // ========== STORAGE BUILDINGS ==========
    warehouse: {
        id: 'warehouse',
        name: 'Warehouse',
        description: 'Stores general resources',
        category: 'storage',
        width: 1,
        height: 1,
        emoji: '🏪',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 30 },
                    { resource: 'stone', amount: 10 },
                ],
                storageCapacity: 500,
                buildTime: 8,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 50 },
                    { resource: 'stone', amount: 25 },
                ],
                storageCapacity: 1000,
                buildTime: 12,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 80 },
                    { resource: 'stone', amount: 50 },
                ],
                storageCapacity: 2000,
                buildTime: 18,
            },
        },
    },

    silo: {
        id: 'silo',
        name: 'Grain Silo',
        description: 'Specialized storage for wheat and bread',
        category: 'storage',
        width: 1,
        height: 1,
        emoji: '🏗️',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 25 },
                    { resource: 'stone', amount: 15 },
                ],
                storageCapacity: 800,
                buildTime: 10,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 45 },
                    { resource: 'stone', amount: 30 },
                ],
                storageCapacity: 1500,
                buildTime: 15,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 70 },
                    { resource: 'stone', amount: 55 },
                ],
                storageCapacity: 3000,
                buildTime: 22,
            },
        },
    },

    // ========== RESIDENTIAL BUILDINGS ==========
    house_small: {
        id: 'house_small',
        name: 'Small House',
        description: 'Houses up to 2 villagers',
        category: 'residential',
        width: 1,
        height: 1,
        emoji: '🏠',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 20 },
                    { resource: 'stone', amount: 5 },
                ],
                residentCapacity: 2,
                buildTime: 10,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 35 },
                    { resource: 'stone', amount: 15 },
                ],
                residentCapacity: 3,
                buildTime: 15,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 50 },
                    { resource: 'stone', amount: 30 },
                ],
                residentCapacity: 4,
                buildTime: 20,
            },
        },
    },

    house_medium: {
        id: 'house_medium',
        name: 'Medium House',
        description: 'Houses up to 4 villagers',
        category: 'residential',
        width: 1,
        height: 1,
        emoji: '🏡',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 40 },
                    { resource: 'stone', amount: 20 },
                ],
                residentCapacity: 4,
                buildTime: 15,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 60 },
                    { resource: 'stone', amount: 35 },
                ],
                residentCapacity: 6,
                buildTime: 22,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 90 },
                    { resource: 'stone', amount: 55 },
                ],
                residentCapacity: 8,
                buildTime: 30,
            },
        },
    },

    // ========== SOCIAL BUILDINGS ==========
    plaza: {
        id: 'plaza',
        name: 'Town Plaza',
        description: 'A gathering place that boosts villager happiness',
        category: 'social',
        width: 1,
        height: 1,
        emoji: '⛲',
        levels: {
            1: {
                cost: [
                    { resource: 'wood', amount: 30 },
                    { resource: 'stone', amount: 30 },
                ],
                buildTime: 20,
            },
            2: {
                cost: [
                    { resource: 'wood', amount: 50 },
                    { resource: 'stone', amount: 50 },
                ],
                buildTime: 30,
            },
            3: {
                cost: [
                    { resource: 'wood', amount: 80 },
                    { resource: 'stone', amount: 80 },
                ],
                buildTime: 40,
            },
        },
    },
};

// Helper function to get building definition
export function getBuildingDefinition(type: BuildingType): BuildingDefinition {
    return BUILDINGS[type];
}

// Building research requirements mapping
// null = always available, string = tech ID required to unlock
export const BUILDING_RESEARCH_REQUIREMENTS: Record<BuildingType, string | null> = {
    // Basic buildings: Always available from start
    wheat_farm: null,
    forest: null,
    stone_mine: null,
    well: null,
    house_small: null,
    warehouse: null,
    
    // Transformation: Need research
    bakery: 'milling_tech',
    sawmill: 'woodworking',
    
    // Advanced housing
    house_medium: 'masonry',
    
    // Storage
    silo: null, // Could gate behind tech later
    
    // Social
    plaza: null,
};

// Helper function to get all buildings by category
export function getBuildingsByCategory(category: BuildingCategory): BuildingDefinition[] {
    return Object.values(BUILDINGS).filter(b => b.category === category);
}

// Helper function to get building cost for a specific level
export function getBuildingCost(type: BuildingType, level: number): { resource: ResourceType; amount: number }[] {
    const building = BUILDINGS[type];
    return building.levels[level]?.cost || [];
}
