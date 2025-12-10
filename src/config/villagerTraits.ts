import type { VillagerTrait, VillagerTraitId } from '../types/villager';

// Trait Definitions
export const VILLAGER_TRAITS: Record<VillagerTraitId, VillagerTrait> = {
    // Positive Traits
    hardworking: {
        id: 'hardworking',
        name: 'Hardworking',
        description: 'Works with extra dedication, slower fatigue gain',
        emoji: '💪',
        effect: (stats) => ({
            fatigue: Math.max(0, stats.fatigue - 5), // Reduces fatigue impact
        }),
    },

    cheerful: {
        id: 'cheerful',
        name: 'Cheerful',
        description: 'Always in a good mood, maintains high happiness',
        emoji: '😊',
        effect: (stats) => ({
            happiness: Math.min(100, stats.happiness + 5),
        }),
    },

    strong: {
        id: 'strong',
        name: 'Strong',
        description: 'Robust constitution, better health',
        emoji: '🦾',
        effect: (stats) => ({
            health: Math.min(100, stats.health + 5),
        }),
    },

    quick_learner: {
        id: 'quick_learner',
        name: 'Quick Learner',
        description: 'Gains XP 20% faster',
        emoji: '🧠',
        effect: (stats) => stats, // XP bonus handled separately
    },

    early_bird: {
        id: 'early_bird',
        name: 'Early Bird',
        description: 'More productive in the morning',
        emoji: '🌅',
        effect: (stats) => stats, // Time-based bonus handled in job system
    },

    // Negative Traits
    lazy: {
        id: 'lazy',
        name: 'Lazy',
        description: 'Tires more quickly from work',
        emoji: '😴',
        effect: (stats) => ({
            fatigue: Math.min(100, stats.fatigue + 5),
        }),
    },

    grumpy: {
        id: 'grumpy',
        name: 'Grumpy',
        description: 'Harder to keep happy',
        emoji: '😠',
        effect: (stats) => ({
            happiness: Math.max(0, stats.happiness - 5),
        }),
    },

    weak: {
        id: 'weak',
        name: 'Weak',
        description: 'More susceptible to health issues',
        emoji: '🤒',
        effect: (stats) => ({
            health: Math.max(0, stats.health - 5),
        }),
    },

    slow_learner: {
        id: 'slow_learner',
        name: 'Slow Learner',
        description: 'Gains XP 20% slower',
        emoji: '🐌',
        effect: (stats) => stats, // XP penalty handled separately
    },

    night_owl: {
        id: 'night_owl',
        name: 'Night Owl',
        description: 'More productive at night',
        emoji: '🦉',
        effect: (stats) => stats, // Time-based bonus handled in job system
    },
};

// Positive and negative trait lists for random generation
export const POSITIVE_TRAITS: VillagerTraitId[] = [
    'hardworking',
    'cheerful',
    'strong',
    'quick_learner',
    'early_bird',
];

export const NEGATIVE_TRAITS: VillagerTraitId[] = [
    'lazy',
    'grumpy',
    'weak',
    'slow_learner',
    'night_owl',
];

// Helper function to get trait
export function getTrait(traitId: VillagerTraitId): VillagerTrait {
    return VILLAGER_TRAITS[traitId];
}

// Helper function to apply all traits to stats
export function applyTraits(stats: VillagerStats, traitIds: string[]): VillagerStats {
    let modifiedStats = { ...stats };

    for (const traitId of traitIds) {
        const trait = VILLAGER_TRAITS[traitId as VillagerTraitId];
        if (trait) {
            const modifications = trait.effect(modifiedStats);
            modifiedStats = { ...modifiedStats, ...modifications };
        }
    }

    return modifiedStats;
}

// Import VillagerStats type
import type { VillagerStats } from '../types/villager';
