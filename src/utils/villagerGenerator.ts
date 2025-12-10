// First Names
const FIRST_NAMES = [
    // Classic names
    'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason',
    'Isabella', 'William', 'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia', 'Lucas',

    // Fantasy-inspired names
    'Aria', 'Finn', 'Luna', 'Kai', 'Stella', 'Rowan', 'Aurora', 'Jasper',
    'Willow', 'Felix', 'Hazel', 'Silas', 'Ivy', 'Theo', 'Rose', 'Leo',

    // Nature-inspired names
    'River', 'Sky', 'Forest', 'Meadow', 'Storm', 'Dawn', 'Ember', 'Sage',
    'Brook', 'Clay', 'Fern', 'Heath', 'Iris', 'Oak', 'Pearl', 'Reed',

    // Cozy/Village names
    'Baker', 'Miller', 'Cooper', 'Fletcher', 'Harper', 'Mason', 'Porter', 'Sawyer',
    'Taylor', 'Tucker', 'Tyler', 'Walker', 'Carter', 'Hunter', 'Parker', 'Spencer',
];

// Last Names
const LAST_NAMES = [
    'Smith', 'Johnson', 'Brown', 'Williams', 'Jones', 'Miller', 'Davis', 'Garcia',
    'Rodriguez', 'Wilson', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson',

    // Fantasy surnames
    'Brightwood', 'Stormwind', 'Ironforge', 'Goldleaf', 'Silverbrook', 'Moonstone',
    'Starlight', 'Sunfire', 'Nightshade', 'Thornwood', 'Wildrose', 'Frostbane',

    // Occupation-based
    'Baker', 'Carpenter', 'Fletcher', 'Gardener', 'Hunter', 'Mason',
    'Potter', 'Shepherd', 'Tanner', 'Weaver', 'Wright', 'Cooper',

    // Nature-based
    'Rivers', 'Woods', 'Fields', 'Hills', 'Brooks', 'Stone',
    'Green', 'Forest', 'Meadows', 'Valley', 'Mountain', 'Lake',
];

/**
 * Generate a random villager name
 */
export function generateVillagerName(): string {
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    return `${firstName} ${lastName}`;
}

/**
 * Generate a random avatar ID
 * Format: "body_head_accessory" (e.g., "1_3_2")
 */
export function generateAvatarId(): string {
    const bodyId = Math.floor(Math.random() * 10) + 1; // 1-10
    const headId = Math.floor(Math.random() * 10) + 1; // 1-10
    const accessoryId = Math.floor(Math.random() * 10); // 0-9 (0 = no accessory)

    return `${bodyId}_${headId}_${accessoryId}`;
}

/**
 * Get a random item from an array
 */
export function getRandomItem<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

/**
 * Get multiple random items from an array (no duplicates)
 */
export function getRandomItems<T>(array: T[], count: number): T[] {
    const shuffled = [...array].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, array.length));
}
