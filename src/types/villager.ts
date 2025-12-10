import type { WeeklySchedule } from './schedule';

export interface VillagerStats {
    happiness: number; // 0-100
    fatigue: number; // 0-100
    health: number; // 0-100
}

export interface VillagerTrait {
    id: VillagerTraitId;
    name: string;
    description: string;
    emoji: string;
    effect: (stats: VillagerStats) => Partial<VillagerStats>; // Modifier function
}

export interface Villager {
    id: string;
    name: string;
    avatarId: string; // Reference to visual asset
    level: number;
    xp: number;

    stats: VillagerStats;

    traits: VillagerTraitId[]; // Array of trait IDs

    jobId: string | null; // Building ID where they work
    homeId: string | null; // Building ID where they live

    schedule: WeeklySchedule; // Weekly work schedule

    joinedAt: number; // Timestamp
}

export type VillagerTraitId =
    | 'hardworking'
    | 'lazy'
    | 'night_owl'
    | 'early_bird'
    | 'cheerful'
    | 'grumpy'
    | 'strong'
    | 'weak'
    | 'quick_learner'
    | 'slow_learner';
