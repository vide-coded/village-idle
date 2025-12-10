import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Building } from '../types/building';
import type { BuildingType } from '../config/buildings';
import type { ResourceType } from '../types/resources';
import { getBuildingDefinition, getBuildingCost } from '../config/buildings';
import { useResourceStore, setBuildingsCallback } from './resourceStore';
import { useGridStore } from './gridStore';
import { useVillagerStore } from './villagerStore';
import { calculateEfficiency, canProduce, calculateProduction, getProducedResource, calculateProductionXP } from '../utils/productionUtils';

interface BuildingState {
    buildings: Record<string, Building>; // Key: building ID
    selectedBuildingId: string | null;
    placementMode: {
        active: boolean;
        buildingType: BuildingType | null;
    };

    // Actions
    buildBuilding: (type: BuildingType, x: number, y: number, chunkId: string) => { success: boolean; error?: string };
    upgradeBuilding: (buildingId: string) => { success: boolean; error?: string };
    destroyBuilding: (buildingId: string) => { success: boolean; error?: string };
    selectBuilding: (buildingId: string | null) => void;
    setPlacementMode: (active: boolean, buildingType?: BuildingType) => void;
    getBuildingAt: (x: number, y: number) => Building | undefined;
    updateBuildingStatus: () => void; // Check if buildings under construction are complete

    // Job assignment
    assignVillagerToBuilding: (buildingId: string, villagerId: string) => { success: boolean; error?: string };
    unassignVillagerFromBuilding: (buildingId: string) => { success: boolean; error?: string };
    updateProductionEfficiency: (buildingId: string, efficiency: number) => void;
    processProduction: () => void; // Main production loop
    
    // Storage management
    collectFromStorage: (buildingId: string) => { success: boolean; error?: string; collected?: number };
    toggleAutoCollect: (buildingId: string) => void;
}

export const useBuildingStore = create<BuildingState>()(
    devtools(
        persist(
            (set, get) => ({
                buildings: {},
                selectedBuildingId: null,
                placementMode: {
                    active: false,
                    buildingType: null,
                },

                // ========== BUILD BUILDING ==========
                buildBuilding: (type: BuildingType, x: number, y: number, chunkId: string) => {
                    const state = get();
                    const definition = getBuildingDefinition(type);
                    const cost = getBuildingCost(type, 1);

                    // RG-001: Check if chunk is unlocked
                    const gridStore = useGridStore.getState();
                    
                    if (!gridStore.isChunkUnlocked(chunkId)) {
                        return { success: false, error: 'Cannot build on locked chunk' };
                    }
                    
                    // Check if tile is empty
                    const tile = gridStore.getTileAt(x, y);
                    if (!tile || tile.type !== 'empty') {
                        return { success: false, error: 'Tile is not empty' };
                    }

                    // RG-001: Check if position is valid (no building already there)
                    const existingBuilding = state.getBuildingAt(x, y);
                    if (existingBuilding) {
                        return { success: false, error: 'A building already exists at this position' };
                    }

                    // RG-002: Check if player has enough resources
                    const resourceStore = useResourceStore.getState();
                    for (const { resource, amount } of cost) {
                        if (resourceStore.inventory[resource] < amount) {
                            return { success: false, error: `Not enough ${resource}. Need ${amount}, have ${resourceStore.inventory[resource]}` };
                        }
                    }

                    // Deduct resources
                    for (const { resource, amount } of cost) {
                        resourceStore.removeResource(resource, amount);
                    }

                    // Create building
                    const now = Date.now();
                    const buildTime = definition.levels[1].buildTime * 1000; // Convert to milliseconds
                    
                    // Initialize storage for production buildings
                    const levelStats = definition.levels[1];
                    let storage: Building['storage'] = undefined;
                    
                    if (levelStats.productionRate && definition.category === 'production') {
                        const producedResource = getProducedResource({ type, level: 1 } as Building);
                        if (producedResource) {
                            storage = {
                                resource: producedResource,
                                current: 0,
                                capacity: 100, // Default storage capacity for production buildings
                                autoCollect: true, // Auto-collect by default
                            };
                        }
                    }
                    
                    const newBuilding: Building = {
                        id: uuidv4(),
                        type,
                        level: 1,
                        position: { x, y },
                        chunkId,
                        storage,
                        status: buildTime > 0 ? 'building' : 'active',
                        constructedAt: now,
                        buildCompletesAt: buildTime > 0 ? now + buildTime : undefined,
                        // Production state
                        assignedVillagerId: null,
                        currentEfficiency: 1.0,
                        lastProductionTick: now,
                    };

                    // Update tile in grid
                    gridStore.updateTile(x, y, { type: 'building', buildingId: newBuilding.id });

                    set((state) => ({
                        buildings: {
                            ...state.buildings,
                            [newBuilding.id]: newBuilding,
                        },
                    }));

                    return { success: true };
                },

                // ========== UPGRADE BUILDING ==========
                upgradeBuilding: (buildingId: string) => {
                    const state = get();
                    const building = state.buildings[buildingId];

                    if (!building) {
                        return { success: false, error: 'Building not found' };
                    }

                    if (building.status === 'building') {
                        return { success: false, error: 'Cannot upgrade a building that is still under construction' };
                    }

                    const definition = getBuildingDefinition(building.type);
                    const nextLevel = building.level + 1;

                    // Check if next level exists
                    if (!definition.levels[nextLevel]) {
                        return { success: false, error: 'Building is already at max level' };
                    }

                    const cost = getBuildingCost(building.type, nextLevel);

                    // Check resources
                    const resourceStore = useResourceStore.getState();
                    for (const { resource, amount } of cost) {
                        if (resourceStore.inventory[resource] < amount) {
                            return { success: false, error: `Not enough ${resource}. Need ${amount}, have ${resourceStore.inventory[resource]}` };
                        }
                    }

                    // Deduct resources
                    for (const { resource, amount } of cost) {
                        resourceStore.removeResource(resource, amount);
                    }

                    // Upgrade building (instant for MVP)
                    set((state) => ({
                        buildings: {
                            ...state.buildings,
                            [buildingId]: {
                                ...building,
                                level: nextLevel,
                            },
                        },
                    }));

                    return { success: true };
                },

                // ========== DESTROY BUILDING ==========
                destroyBuilding: (buildingId: string) => {
                    const state = get();
                    const building = state.buildings[buildingId];

                    if (!building) {
                        return { success: false, error: 'Building not found' };
                    }

                    // Unassign villager if any
                    if (building.assignedVillagerId) {
                        state.unassignVillagerFromBuilding(buildingId);
                    }

                    // RG-003: Refund 50% of resources from current level
                    const cost = getBuildingCost(building.type, building.level);
                    const resourceStore = useResourceStore.getState();

                    for (const { resource, amount } of cost) {
                        const refundAmount = Math.floor(amount * 0.5);
                        resourceStore.addResource(resource, refundAmount);
                    }

                    // Update tile in grid - set back to empty
                    const gridStore = useGridStore.getState();
                    gridStore.updateTile(building.position.x, building.position.y, { type: 'empty', buildingId: undefined });

                    // Remove building
                    const newBuildings = { ...state.buildings };
                    delete newBuildings[buildingId];

                    set({
                        buildings: newBuildings,
                        selectedBuildingId: state.selectedBuildingId === buildingId ? null : state.selectedBuildingId,
                    });

                    return { success: true };
                },

                // ========== SELECT BUILDING ==========
                selectBuilding: (buildingId: string | null) => {
                    console.log('[BuildingStore] selectBuilding called with:', buildingId);
                    set({ selectedBuildingId: buildingId });
                    console.log('[BuildingStore] selectedBuildingId set to:', buildingId);
                },

                // ========== PLACEMENT MODE ==========
                setPlacementMode: (active: boolean, buildingType?: BuildingType) => {
                    set({
                        placementMode: {
                            active,
                            buildingType: buildingType || null,
                        },
                    });
                },

                // ========== GET BUILDING AT POSITION ==========
                getBuildingAt: (x: number, y: number) => {
                    const state = get();
                    return Object.values(state.buildings).find(
                        (b) => b.position.x === x && b.position.y === y
                    );
                },

                // ========== UPDATE BUILDING STATUS ==========
                updateBuildingStatus: () => {
                    const now = Date.now();
                    const state = get();
                    const updatedBuildings = { ...state.buildings };
                    let hasChanges = false;

                    for (const [id, building] of Object.entries(updatedBuildings)) {
                        if (building.status === 'building' && building.buildCompletesAt && now >= building.buildCompletesAt) {
                            updatedBuildings[id] = {
                                ...building,
                                status: 'active',
                                buildCompletesAt: undefined,
                            };
                            hasChanges = true;
                        }
                    }

                    if (hasChanges) {
                        set({ buildings: updatedBuildings });
                    }
                },

                // ========== ASSIGN VILLAGER TO BUILDING ==========
                assignVillagerToBuilding: (buildingId: string, villagerId: string) => {
                    const state = get();
                    const building = state.buildings[buildingId];

                    if (!building) {
                        return { success: false, error: 'Building not found' };
                    }

                    // Check if building already has a worker
                    if (building.assignedVillagerId) {
                        return { success: false, error: 'Building already has a worker assigned' };
                    }

                    // Verify villager exists and is not already working
                    const villagerStore = useVillagerStore.getState();
                    const villager = villagerStore.villagers[villagerId];
                    
                    if (!villager) {
                        return { success: false, error: 'Villager not found' };
                    }
                    
                    if (villager.jobId) {
                        return { success: false, error: 'Villager is already assigned to another job' };
                    }

                    // Update building
                    set((state) => ({
                        buildings: {
                            ...state.buildings,
                            [buildingId]: {
                                ...building,
                                assignedVillagerId: villagerId,
                            },
                        },
                    }));

                    // Also update villager's jobId in villager store
                    villagerStore.assignJob(villagerId, buildingId);

                    return { success: true };
                },

                // ========== UNASSIGN VILLAGER FROM BUILDING ==========
                unassignVillagerFromBuilding: (buildingId: string) => {
                    const state = get();
                    const building = state.buildings[buildingId];

                    if (!building) {
                        return { success: false, error: 'Building not found' };
                    }

                    const previousVillagerId = building.assignedVillagerId;

                    // Update building
                    set((state) => ({
                        buildings: {
                            ...state.buildings,
                            [buildingId]: {
                                ...building,
                                assignedVillagerId: null,
                                currentEfficiency: 1.0,
                            },
                        },
                    }));

                    // Also update villager's jobId in villager store
                    if (previousVillagerId) {
                        const villagerStore = useVillagerStore.getState();
                        villagerStore.assignJob(previousVillagerId, null);
                    }

                    return { success: true };
                },

                // ========== UPDATE PRODUCTION EFFICIENCY ==========
                updateProductionEfficiency: (buildingId: string, efficiency: number) => {
                    set((state) => {
                        const building = state.buildings[buildingId];
                        if (!building) return state;

                        return {
                            buildings: {
                                ...state.buildings,
                                [buildingId]: {
                                    ...building,
                                    currentEfficiency: efficiency,
                                },
                            },
                        };
                    });
                },

                // ========== PROCESS PRODUCTION ==========
                processProduction: async () => {
                    const state = get();
                    const now = Date.now();

                    console.log('🏭 Production loop running...');
                    
                    // Check debug settings
                    const { useGameStore } = await import('./gameStore');
                    const debugSettings = useGameStore.getState().settings?.debug;
                    if (debugSettings?.disableScheduleChecks) {
                        console.log('🔧 DEBUG: Schedule checks disabled - villagers work 24/7');
                    }
                    
                    console.log('📊 Processing production for', Object.keys(state.buildings).length, 'buildings');

                    // Get villager store to check activities and update XP
                    const { useVillagerStore } = await import('./villagerStore');
                    const villagerStore = useVillagerStore.getState();
                    const resourceStore = useResourceStore.getState();

                    const updates: Record<string, Partial<Building>> = {};
                    let productionCount = 0;

                    for (const [id, building] of Object.entries(state.buildings)) {
                        console.log(`🏢 Building ${building.type} (${id}):`, {
                            hasVillager: !!building.assignedVillagerId,
                            status: building.status,
                            villagerId: building.assignedVillagerId
                        });

                        if (!building.assignedVillagerId) {
                            console.log('  ⚠️ No villager assigned');
                            continue;
                        }

                        const villager = villagerStore.villagers[building.assignedVillagerId];
                        if (!villager) {
                            console.log('  ⚠️ Villager not found');
                            continue;
                        }

                        const currentActivity = villagerStore.getCurrentActivity(building.assignedVillagerId);
                        console.log(`  👷 Villager activity: ${currentActivity}`);

                        // Check if can produce
                        if (canProduce(building, villager, currentActivity)) {
                            // Get resource type first
                            const resourceType = getProducedResource(building);
                            console.log(`  📦 Producing: ${resourceType}`);

                            // Calculate efficiency with research bonus
                            const efficiency = calculateEfficiency(villager, building, resourceType || undefined);

                            // Calculate time delta
                            const deltaTime = now - building.lastProductionTick;
                            console.log(`  ⏱️ Time delta: ${deltaTime}ms, Efficiency: ${efficiency}`);

                            // Import consumption utils
                            const { getProductionLimitFromInputs, consumeInputResources } = await import('../utils/consumptionUtils');
                            
                            // Check input limitations
                            const productionScale = getProductionLimitFromInputs(building, deltaTime, efficiency);
                            
                            if (productionScale > 0) {
                                // Calculate production with research bonuses
                                const baseProduction = calculateProduction(building, efficiency, deltaTime, resourceType || undefined);
                                const actualProduction = baseProduction * productionScale;
                                console.log(`  ✨ Production amount: ${actualProduction.toFixed(2)} (scale: ${productionScale.toFixed(2)})`);

                                if (actualProduction > 0) {
                                    // Consume inputs
                                    const consumed = consumeInputResources(building, deltaTime, efficiency, productionScale);
                                    
                                    if (consumed && resourceType && (resourceType as string) in resourceStore.inventory) {
                                        // Check if building has storage
                                        if (building.storage) {
                                            // Add to building storage instead of global
                                            const spaceLeft = building.storage.capacity - building.storage.current;
                                            
                                            if (spaceLeft > 0) {
                                                const toStore = Math.min(actualProduction, spaceLeft);
                                                
                                                updates[id] = {
                                                    ...updates[id],
                                                    storage: {
                                                        ...building.storage,
                                                        current: building.storage.current + toStore,
                                                    },
                                                };
                                                
                                                console.log(`  📦 Stored ${toStore.toFixed(2)} ${resourceType} in building (${building.storage.current + toStore}/${building.storage.capacity})`);
                                                productionCount++;
                                                
                                                // Award XP
                                                const xp = calculateProductionXP(toStore);
                                                if (xp > 0) {
                                                    villagerStore.addXP(building.assignedVillagerId, xp);
                                                }
                                            } else {
                                                console.log(`  ⚠️ Building storage full (${building.storage.capacity})`);
                                            }
                                        } else {
                                            // No storage, add directly to global inventory (existing behavior)
                                            resourceStore.addResource(resourceType as ResourceType, actualProduction);
                                            console.log(`  ✅ Added ${actualProduction.toFixed(2)} ${resourceType}`);
                                            productionCount++;
                                            
                                            // Award XP
                                            const xp = calculateProductionXP(actualProduction);
                                            if (xp > 0) {
                                                villagerStore.addXP(building.assignedVillagerId, xp);
                                            }
                                        }
                                        
                                        if (productionScale < 1.0) {
                                            console.log(`  ⚠️ Production limited to ${(productionScale * 100).toFixed(0)}% (insufficient inputs)`);
                                        }
                                    }
                                }
                            } else {
                                console.log(`  ❌ No production (missing input resources)`);
                            }

                            // Update building state
                            updates[id] = {
                                currentEfficiency: efficiency,
                                lastProductionTick: now,
                            };
                        } else {
                            console.log('  ❌ Cannot produce');
                            // Not producing, just update tick time
                            updates[id] = {
                                lastProductionTick: now,
                            };
                        }
                    }

                    console.log(`✅ Production complete: ${productionCount} buildings produced resources`);

                    // Apply all updates
                    if (Object.keys(updates).length > 0) {
                        set((state) => {
                            const newBuildings = { ...state.buildings };
                            for (const [id, buildingUpdates] of Object.entries(updates)) {
                                newBuildings[id] = {
                                    ...newBuildings[id],
                                    ...buildingUpdates,
                                };
                            }
                            return { buildings: newBuildings };
                        });
                    }
                },

                // ========== COLLECT FROM STORAGE ==========
                collectFromStorage: (buildingId: string) => {
                    const state = get();
                    const building = state.buildings[buildingId];

                    if (!building) {
                        return { success: false, error: 'Building not found' };
                    }

                    if (!building.storage) {
                        return { success: false, error: 'Building has no storage' };
                    }

                    if (building.storage.current === 0) {
                        return { success: false, error: 'Storage is empty' };
                    }

                    const resourceStore = useResourceStore.getState();
                    const amountToCollect = building.storage.current;
                    const resourceType = building.storage.resource;

                    // Simply add to global inventory (it will be capped by resource store)
                    const currentAmount = resourceStore.inventory[resourceType];
                    
                    // Try to add the resources
                    resourceStore.addResource(resourceType, amountToCollect);
                    
                    // Check how much was actually added
                    const newAmount = resourceStore.inventory[resourceType];
                    const collected = newAmount - currentAmount;

                    if (collected === 0) {
                        return { success: false, error: 'Global storage is full' };
                    }

                    // Remove from building storage
                    set((state) => ({
                        buildings: {
                            ...state.buildings,
                            [buildingId]: {
                                ...building,
                                storage: {
                                    ...building.storage!,
                                    current: building.storage!.current - collected,
                                },
                            },
                        },
                    }));

                    console.log(`📦 Collected ${collected.toFixed(0)} ${resourceType} from ${building.type}`);

                    return { success: true, collected };
                },

                // ========== TOGGLE AUTO COLLECT ==========
                toggleAutoCollect: (buildingId: string) => {
                    const state = get();
                    const building = state.buildings[buildingId];

                    if (!building?.storage) return;

                    set((state) => ({
                        buildings: {
                            ...state.buildings,
                            [buildingId]: {
                                ...building,
                                storage: {
                                    ...building.storage!,
                                    autoCollect: !(building.storage!.autoCollect ?? true),
                                },
                            },
                        },
                    }));
                },
            }),
            {
                name: 'village-idle-buildings',
            }
        )
    )
);

// Register callback for resource limits calculation (avoids circular dependency)
setBuildingsCallback(() => Object.values(useBuildingStore.getState().buildings));
