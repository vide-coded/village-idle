import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Villager, VillagerStats } from '../types/villager';
import type { WeeklySchedule, ActivityType } from '../types/schedule';
import { generateVillagerName, generateAvatarId, getRandomItem } from '../utils/villagerGenerator';
import { POSITIVE_TRAITS, NEGATIVE_TRAITS } from '../config/villagerTraits';
import { useBuildingStore } from './buildingStore';
import { getBuildingDefinition } from '../config/buildings';
import { createDefaultSchedule, validateSchedule, getCurrentActivity as getActivityFromSchedule } from '../utils/scheduleUtils';
import { FATIGUE_GAIN_PER_WORK_HOUR, FATIGUE_LOSS_PER_REST_HOUR, FATIGUE_LOSS_PER_SLEEP_HOUR } from '../types/schedule';

interface VillagerState {
    villagers: Record<string, Villager>; // Key: villager ID
    selectedVillagerId: string | null;
    autoRecruitEnabled: boolean;
    lastRecruitmentTime: number;

    // Actions
    recruitVillager: () => { success: boolean; error?: string; villagerId?: string };
    removeVillager: (villagerId: string) => { success: boolean; error?: string };
    updateVillagerStats: (villagerId: string, stats: Partial<VillagerStats>) => void;
    assignJob: (villagerId: string, buildingId: string | null) => { success: boolean; error?: string };
    assignHome: (villagerId: string, buildingId: string | null) => { success: boolean; error?: string };
    selectVillager: (villagerId: string | null) => void;
    addXP: (villagerId: string, amount: number) => void;
    setAutoRecruit: (enabled: boolean) => void;
    checkAutoRecruitment: () => void;
    getPopulationCapacity: () => { current: number; max: number };
    getResidents: (buildingId: string) => Villager[]; // NEW: Get residents of a building

    // Schedule actions
    updateSchedule: (villagerId: string, schedule: WeeklySchedule) => { success: boolean; error?: string };
    getCurrentActivity: (villagerId: string) => ActivityType | null;
    updateFatigueFromActivity: () => void; // Update fatigue based on current activity
}

// Constants
const RECRUITMENT_COOLDOWN = 5 * 60 * 1000; // 5 minutes in milliseconds
const INITIAL_STATS: VillagerStats = {
    happiness: 80,
    fatigue: 0,
    health: 100,
};

// Helper to create a starting villager
function createStartingVillager(): Villager {
    const now = Date.now();
    return {
        id: uuidv4(),
        name: generateVillagerName(),
        avatarId: generateAvatarId(),
        level: 1,
        xp: 0,
        stats: { ...INITIAL_STATS },
        traits: generateTraits(),
        jobId: null,
        homeId: null,
        schedule: createDefaultSchedule(),
        joinedAt: now,
    };
}

// Create initial villagers (2 starting villagers)
function createInitialVillagers(): Record<string, Villager> {
    const villagers: Record<string, Villager> = {};
    for (let i = 0; i < 2; i++) {
        const villager = createStartingVillager();
        villagers[villager.id] = villager;
    }
    return villagers;
}

export const useVillagerStore = create<VillagerState>()(
    devtools(
        persist(
            (set, get) => ({
                villagers: createInitialVillagers(), // Start with 2 villagers
                selectedVillagerId: null,
                autoRecruitEnabled: true,
                lastRecruitmentTime: 0,

                // ========== RECRUIT VILLAGER ==========
                recruitVillager: () => {
                    const state = get();
                    const { current, max } = state.getPopulationCapacity();

                    // RG-001: Check population limit
                    if (current >= max) {
                        return { success: false, error: 'Population limit reached. Build more houses!' };
                    }

                    // Generate villager
                    const now = Date.now();
                    
                    // Find available home
                    const buildingStore = useBuildingStore.getState();
                    const houses = Object.values(buildingStore.buildings).filter(b => {
                        const def = getBuildingDefinition(b.type);
                        return def.category === 'residential';
                    });
                    
                    let assignedHomeId: string | null = null;
                    
                    // Try to find a house with space
                    for (const house of houses) {
                        const definition = getBuildingDefinition(house.type);
                        const capacity = definition.levels[house.level].residentCapacity || 0;
                        const currentResidents = Object.values(state.villagers).filter(
                            v => v.homeId === house.id
                        ).length;
                        
                        if (currentResidents < capacity) {
                            assignedHomeId = house.id;
                            break;
                        }
                    }
                    
                    const newVillager: Villager = {
                        id: uuidv4(),
                        name: generateVillagerName(),
                        avatarId: generateAvatarId(),
                        level: 1,
                        xp: 0,
                        stats: { ...INITIAL_STATS },
                        traits: generateTraits(),
                        jobId: null,
                        homeId: assignedHomeId, // Auto-assign home
                        schedule: createDefaultSchedule(),
                        joinedAt: now,
                    };

                    set((state) => ({
                        villagers: {
                            ...state.villagers,
                            [newVillager.id]: newVillager,
                        },
                        lastRecruitmentTime: now,
                    }));

                    return { success: true, villagerId: newVillager.id };
                },

                // ========== REMOVE VILLAGER ==========
                removeVillager: (villagerId: string) => {
                    const state = get();
                    const villager = state.villagers[villagerId];

                    if (!villager) {
                        return { success: false, error: 'Villager not found' };
                    }

                    // Remove villager
                    const newVillagers = { ...state.villagers };
                    delete newVillagers[villagerId];

                    set({
                        villagers: newVillagers,
                        selectedVillagerId: state.selectedVillagerId === villagerId ? null : state.selectedVillagerId,
                    });

                    return { success: true };
                },

                // ========== UPDATE VILLAGER STATS ==========
                updateVillagerStats: (villagerId: string, stats: Partial<VillagerStats>) => {
                    set((state) => {
                        const villager = state.villagers[villagerId];
                        if (!villager) return state;

                        return {
                            villagers: {
                                ...state.villagers,
                                [villagerId]: {
                                    ...villager,
                                    stats: {
                                        ...villager.stats,
                                        ...stats,
                                        // Clamp values between 0 and 100
                                        happiness: Math.max(0, Math.min(100, stats.happiness ?? villager.stats.happiness)),
                                        fatigue: Math.max(0, Math.min(100, stats.fatigue ?? villager.stats.fatigue)),
                                        health: Math.max(0, Math.min(100, stats.health ?? villager.stats.health)),
                                    },
                                },
                            },
                        };
                    });
                },

                // ========== ASSIGN JOB ==========
                assignJob: (villagerId: string, buildingId: string | null) => {
                    const state = get();
                    const villager = state.villagers[villagerId];

                    if (!villager) {
                        return { success: false, error: 'Villager not found' };
                    }

                    // If assigning to a building, check if it exists
                    if (buildingId) {
                        const buildingStore = useBuildingStore.getState();
                        const building = buildingStore.buildings[buildingId];
                        if (!building) {
                            return { success: false, error: 'Building not found' };
                        }
                    }

                    set((state) => ({
                        villagers: {
                            ...state.villagers,
                            [villagerId]: {
                                ...villager,
                                jobId: buildingId,
                            },
                        },
                    }));

                    return { success: true };
                },

                // ========== ASSIGN HOME ==========
                assignHome: (villagerId: string, buildingId: string | null) => {
                    const state = get();
                    const villager = state.villagers[villagerId];

                    if (!villager) {
                        return { success: false, error: 'Villager not found' };
                    }

                    // If assigning to a building, validate capacity
                    if (buildingId) {
                        const buildingStore = useBuildingStore.getState();
                        const building = buildingStore.buildings[buildingId];
                        
                        if (!building) {
                            return { success: false, error: 'Building not found' };
                        }

                        // Check if building is residential
                        const definition = getBuildingDefinition(building.type);
                        if (definition.category !== 'residential') {
                            return { success: false, error: 'Building is not a house' };
                        }

                        // Check capacity
                        const levelStats = definition.levels[building.level];
                        const capacity = levelStats.residentCapacity || 0;
                        
                        // Count current residents (excluding this villager)
                        const currentResidents = Object.values(state.villagers).filter(
                            v => v.homeId === buildingId && v.id !== villagerId
                        ).length;
                        
                        if (currentResidents >= capacity) {
                            return { success: false, error: `House is full (${capacity}/${capacity})` };
                        }
                    }

                    set((state) => ({
                        villagers: {
                            ...state.villagers,
                            [villagerId]: {
                                ...state.villagers[villagerId],
                                homeId: buildingId,
                            },
                        },
                    }));

                    return { success: true };
                },

                // ========== SELECT VILLAGER ==========
                selectVillager: (villagerId: string | null) => {
                    set({ selectedVillagerId: villagerId });
                },

                // ========== ADD XP ==========
                addXP: (villagerId: string, amount: number) => {
                    set((state) => {
                        const villager = state.villagers[villagerId];
                        if (!villager) return state;

                        // Apply trait modifiers
                        let xpGain = amount;
                        if (villager.traits.includes('quick_learner')) {
                            xpGain *= 1.2;
                        }
                        if (villager.traits.includes('slow_learner')) {
                            xpGain *= 0.8;
                        }

                        const newXP = villager.xp + xpGain;
                        const xpForNextLevel = villager.level * 100; // Simple formula: level * 100 XP

                        let newLevel = villager.level;
                        let remainingXP = newXP;

                        // Check for level up
                        if (newXP >= xpForNextLevel) {
                            newLevel += 1;
                            remainingXP = newXP - xpForNextLevel;
                        }

                        return {
                            villagers: {
                                ...state.villagers,
                                [villagerId]: {
                                    ...villager,
                                    xp: remainingXP,
                                    level: newLevel,
                                },
                            },
                        };
                    });
                },

                // ========== AUTO RECRUITMENT ==========
                setAutoRecruit: (enabled: boolean) => {
                    set({ autoRecruitEnabled: enabled });
                },

                checkAutoRecruitment: () => {
                    const state = get();
                    if (!state.autoRecruitEnabled) return;

                    const now = Date.now();
                    const timeSinceLastRecruit = now - state.lastRecruitmentTime;

                    // RG-002: Auto recruit if cooldown passed and space available
                    if (timeSinceLastRecruit >= RECRUITMENT_COOLDOWN) {
                        const { current, max } = state.getPopulationCapacity();
                        if (current < max) {
                            state.recruitVillager();
                        }
                    }
                },

                // ========== GET POPULATION CAPACITY ==========
                getPopulationCapacity: () => {
                    const state = get();
                    const buildingStore = useBuildingStore.getState();

                    let maxCapacity = 0;

                    // Calculate total housing capacity
                    Object.values(buildingStore.buildings).forEach((building) => {
                        // Import building definitions to check capacity
                        const definition = getBuildingDefinition(building.type);

                        if (definition.category === 'residential') {
                            const levelStats = definition.levels[building.level];
                            maxCapacity += levelStats.residentCapacity || 0;
                        }
                    });

                    const currentPopulation = Object.keys(state.villagers).length;

                    return {
                        current: currentPopulation,
                        max: maxCapacity,
                    };
                },

                // ========== GET RESIDENTS ==========
                getResidents: (buildingId: string) => {
                    const state = get();
                    return Object.values(state.villagers).filter(v => v.homeId === buildingId);
                },

                // ========== UPDATE SCHEDULE ==========
                updateSchedule: (villagerId: string, schedule: WeeklySchedule) => {
                    const state = get();
                    const villager = state.villagers[villagerId];

                    if (!villager) {
                        return { success: false, error: 'Villager not found' };
                    }

                    // Validate schedule
                    const validation = validateSchedule(schedule);
                    if (!validation.valid) {
                        return { success: false, error: validation.error };
                    }

                    set((state) => ({
                        villagers: {
                            ...state.villagers,
                            [villagerId]: {
                                ...villager,
                                schedule,
                            },
                        },
                    }));

                    return { success: true };
                },

                // ========== GET CURRENT ACTIVITY ==========
                getCurrentActivity: (villagerId: string) => {
                    const state = get();
                    const villager = state.villagers[villagerId];

                    if (!villager) {
                        return null;
                    }

                    const now = new Date();
                    return getActivityFromSchedule(villager.schedule, now);
                },

                // ========== UPDATE FATIGUE FROM ACTIVITY ==========
                updateFatigueFromActivity: () => {
                    const state = get();
                    const now = new Date();

                    // Calculate fatigue change per update (assuming called every minute)
                    // Divide hourly rates by 60 to get per-minute rates
                    const FATIGUE_PER_MINUTE = {
                        work: FATIGUE_GAIN_PER_WORK_HOUR / 60,
                        rest: -FATIGUE_LOSS_PER_REST_HOUR / 60,
                        sleep: -FATIGUE_LOSS_PER_SLEEP_HOUR / 60,
                        leisure: 0, // Neutral
                    };

                    const updates: Record<string, Partial<VillagerStats>> = {};

                    for (const [id, villager] of Object.entries(state.villagers)) {
                        const activity = getActivityFromSchedule(villager.schedule, now);
                        const fatigueChange = FATIGUE_PER_MINUTE[activity];

                        if (fatigueChange !== 0) {
                            const newFatigue = Math.max(0, Math.min(100, villager.stats.fatigue + fatigueChange));
                            updates[id] = { fatigue: newFatigue };
                        }
                    }

                    // Apply all updates
                    if (Object.keys(updates).length > 0) {
                        set((state) => {
                            const newVillagers = { ...state.villagers };
                            for (const [id, statUpdates] of Object.entries(updates)) {
                                newVillagers[id] = {
                                    ...newVillagers[id],
                                    stats: {
                                        ...newVillagers[id].stats,
                                        ...statUpdates,
                                    },
                                };
                            }
                            return { villagers: newVillagers };
                        });
                    }
                },
            }),
            {
                name: 'village-idle-villagers',
                onRehydrateStorage: () => (state) => {
                    // If no villagers exist after rehydration, add starting villagers
                    if (state && Object.keys(state.villagers).length === 0) {
                        console.log('🎯 No villagers found, adding starting villagers...');
                        state.villagers = createInitialVillagers();
                    }
                },
            }
        )
    )
);

// ========== HELPER FUNCTIONS ==========

/**
 * Generate random traits for a new villager
 * 1 positive trait guaranteed, 30% chance of 1 negative trait
 */
function generateTraits(): string[] {
    const traits: string[] = [];

    // Always get 1 positive trait
    const positiveTrait = getRandomItem(POSITIVE_TRAITS);
    traits.push(positiveTrait);

    // 30% chance of getting 1 negative trait
    if (Math.random() < 0.3) {
        const negativeTrait = getRandomItem(NEGATIVE_TRAITS);
        traits.push(negativeTrait);
    }

    return traits;
}
