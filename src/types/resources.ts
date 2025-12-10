export type ResourceType =
    | 'wood' | 'stone' | 'wheat' | 'water' | 'iron' // Tier 1
    | 'bread' | 'planks' | 'tools' // Tier 2
    | 'gold' | 'gems'; // Rare

export interface ResourceDefinition {
    id: ResourceType;
    name: string;
    tier: 1 | 2 | 3;
    baseLimit: number;
}

export const RESOURCES: Record<ResourceType, ResourceDefinition> = {
    wood: { id: 'wood', name: 'Bois', tier: 1, baseLimit: 100 },
    stone: { id: 'stone', name: 'Pierre', tier: 1, baseLimit: 50 },
    wheat: { id: 'wheat', name: 'Blé', tier: 1, baseLimit: 100 },
    water: { id: 'water', name: 'Eau', tier: 1, baseLimit: 200 },
    iron: { id: 'iron', name: 'Fer', tier: 1, baseLimit: 20 },
    bread: { id: 'bread', name: 'Pain', tier: 2, baseLimit: 50 },
    planks: { id: 'planks', name: 'Planches', tier: 2, baseLimit: 50 },
    tools: { id: 'tools', name: 'Outils', tier: 2, baseLimit: 10 },
    gold: { id: 'gold', name: 'Or', tier: 3, baseLimit: 1000 },
    gems: { id: 'gems', name: 'Gemmes', tier: 3, baseLimit: 10 },
};
