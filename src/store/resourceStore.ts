import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { RESOURCES } from '../types/resources';
import type { ResourceType } from '../types/resources';
import type { Building } from '../types/building';
import { calculateAllResourceLimits } from '../utils/resourceLimitUtils';
import { useResearchStore } from './researchStore';

interface ResourceState {
    inventory: Record<ResourceType, number>;
    storageCapacity: Record<ResourceType, number>;

    // Actions
    addResource: (type: ResourceType, amount: number) => void;
    removeResource: (type: ResourceType, amount: number) => boolean;
    hasEnough: (type: ResourceType, amount: number) => boolean;
    hasStorageFeature: () => boolean;
    getStorageRemaining: (resource: ResourceType) => number;
    canAddResource: (resource: ResourceType, amount: number) => boolean;
}

const INITIAL_INVENTORY: Record<ResourceType, number> = Object.keys(RESOURCES).reduce((acc, key) => {
    acc[key as ResourceType] = 0;
    return acc;
}, {} as Record<ResourceType, number>);

// Callback to get buildings - will be set by buildingStore
let getBuildingsCallback: (() => Building[]) | null = null;

export function setBuildingsCallback(callback: () => Building[]) {
    getBuildingsCallback = callback;
}

export const useResourceStore = create<ResourceState>()(
    devtools(
        persist(
            (set, get) => ({
                inventory: { ...INITIAL_INVENTORY, wood: 100, stone: 20, water: 50 }, // Starter resources
                storageCapacity: {
                    wheat: Infinity,
                    bread: Infinity,
                    wood: Infinity,
                    planks: Infinity,
                    stone: Infinity,
                    iron: Infinity,
                    water: Infinity,
                    gold: Infinity,
                    tools: Infinity,
                    gems: Infinity
                },

                hasStorageFeature: (): boolean => {
                    return useResearchStore.getState().hasFeature('storage_system');
                },

                getStorageRemaining: (resource: ResourceType): number => {
                    const state = get();
                    if (!state.hasStorageFeature()) {
                        return Infinity; // No limit if feature not unlocked
                    }
                    return state.storageCapacity[resource] - state.inventory[resource];
                },

                canAddResource: (resource: ResourceType, amount: number): boolean => {
                    const state = get();
                    if (!state.hasStorageFeature()) {
                        return true; // No limit if feature not unlocked
                    }
                    return state.inventory[resource] + amount <= state.storageCapacity[resource];
                },

                addResource: (type: ResourceType, amount: number) => {
                    console.log(`[ResourceStore] addResource called: ${type} + ${amount}`);
                    set((state) => {
                        const current = state.inventory[type];
                        console.log(`[ResourceStore] Current ${type}: ${current}`);
                        
                        // Check storage limit if feature enabled
                        if (state.hasStorageFeature()) {
                            const capacity = state.storageCapacity[type];
                            const remaining = capacity - current;
                            
                            if (remaining <= 0) {
                                console.warn(`[Storage] ${type} storage full (${capacity}/${capacity})`);
                                return state; // No change
                            }
                            
                            if (amount > remaining) {
                                const limitedAmount = remaining;
                                console.warn(`[Storage] ${type} limited to ${limitedAmount} (capacity: ${capacity})`);
                                const newValue = current + limitedAmount;
                                console.log(`[ResourceStore] New ${type} value: ${newValue}`);
                                return {
                                    inventory: { ...state.inventory, [type]: newValue },
                                };
                            }
                        }
                        
                        const newValue = current + amount;
                        console.log(`[ResourceStore] New ${type} value: ${newValue} (was ${current}, added ${amount})`);
                        return {
                            inventory: { ...state.inventory, [type]: newValue },
                        };
                    });
                },

                removeResource: (type: ResourceType, amount: number) => {
                    const state = get();
                    if (state.inventory[type] >= amount) {
                        set((state) => ({
                            inventory: { ...state.inventory, [type]: state.inventory[type] - amount },
                        }));
                        return true;
                    }
                    return false;
                },

                hasEnough: (type: ResourceType, amount: number) => {
                    return get().inventory[type] >= amount;
                },
            }),
            {
                name: 'village-idle-resources',
            }
        )
    )
);

/**
 * Get current resource limits based on storage buildings
 * This is a standalone function to avoid circular dependency
 */
export function getResourceLimits(): Record<ResourceType, number> {
    if (!getBuildingsCallback) {
        // Return base limits if callback not set yet
        return Object.keys(RESOURCES).reduce((acc, key) => {
            acc[key as ResourceType] = RESOURCES[key as ResourceType].baseLimit;
            return acc;
        }, {} as Record<ResourceType, number>);
    }
    
    const buildings = getBuildingsCallback();
    return calculateAllResourceLimits(buildings);
}

/**
 * Get limit for a specific resource type
 */
export function getResourceLimit(type: ResourceType): number {
    return getResourceLimits()[type];
}
