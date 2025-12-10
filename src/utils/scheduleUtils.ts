import type {
    WeeklySchedule,
    DaySchedule,
    ScheduleBlock,
    ActivityType,
    DayOfWeek
} from '../types/schedule';
import {
    DAYS_OF_WEEK,
    WEEKEND_DAYS,
    WORK_DAYS,
    MAX_WORK_HOURS_PER_WEEK
} from '../types/schedule';

/**
 * Get the current day of week from a Date object
 */
export function getDayOfWeek(date: Date): DayOfWeek {
    const dayIndex = date.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const mapping: DayOfWeek[] = [
        'sunday',
        'monday',
        'tuesday',
        'wednesday',
        'thursday',
        'friday',
        'saturday',
    ];
    return mapping[dayIndex];
}

/**
 * Get the current activity for a villager at a specific date/time
 */
export function getCurrentActivity(schedule: WeeklySchedule, date: Date): ActivityType {
    const dayOfWeek = getDayOfWeek(date);
    const currentHour = date.getHours();

    const daySchedule = schedule[dayOfWeek];

    // Find the block that contains the current hour
    for (const block of daySchedule.blocks) {
        if (currentHour >= block.startHour && currentHour < block.endHour) {
            return block.activity;
        }
    }

    // Default to rest if no block found
    return 'rest';
}

/**
 * Calculate total work hours in a weekly schedule
 * NOTE: Only counts weekday (Mon-Fri) work hours, as per RG-002
 */
export function calculateTotalWorkHours(schedule: WeeklySchedule): number {
    let totalHours = 0;

    // Only count work days (Monday-Friday)
    for (const day of WORK_DAYS) {
        const daySchedule = schedule[day];
        for (const block of daySchedule.blocks) {
            if (block.activity === 'work') {
                totalHours += (block.endHour - block.startHour);
            }
        }
    }

    return totalHours;
}

/**
 * Calculate work hours breakdown by day
 */
export function getWorkHoursBreakdown(schedule: WeeklySchedule): Record<DayOfWeek, number> {
    const breakdown: Partial<Record<DayOfWeek, number>> = {};
    
    for (const day of DAYS_OF_WEEK) {
        let dayHours = 0;
        for (const block of schedule[day].blocks) {
            if (block.activity === 'work') {
                dayHours += (block.endHour - block.startHour);
            }
        }
        breakdown[day] = dayHours;
    }
    
    return breakdown as Record<DayOfWeek, number>;
}

/**
 * Calculate how many work hours can still be added to a schedule
 */
export function getRemainingWorkHours(schedule: WeeklySchedule): number {
    const current = calculateTotalWorkHours(schedule);
    return Math.max(0, MAX_WORK_HOURS_PER_WEEK - current);
}

/**
 * Validate if a schedule modification is allowed
 * RG-002: Max 35h work per week (weekdays only)
 * RG-003: No work on weekends
 */
export function validateSchedule(schedule: WeeklySchedule): { valid: boolean; error?: string; details?: string } {
    // Check 1: Validate day schedules structure (no overlaps, valid hours)
    for (const day of DAYS_OF_WEEK) {
        const dayValidation = validateDaySchedule(schedule[day].blocks);
        if (!dayValidation.valid) {
            return dayValidation;
        }
    }
    
    // Check 2: Weekend work restriction
    for (const day of WEEKEND_DAYS) {
        const daySchedule = schedule[day];
        for (const block of daySchedule.blocks) {
            if (block.activity === 'work') {
                return {
                    valid: false,
                    error: "C'est le weekend! No work allowed on Saturday and Sunday. Villagers need rest! 🌿"
                };
            }
        }
    }

    // Check 3: 35h weekly limit (only counting Mon-Fri)
    const totalWorkHours = calculateTotalWorkHours(schedule); // Now only counts weekdays
    if (totalWorkHours > MAX_WORK_HOURS_PER_WEEK) {
        const breakdown = getWorkHoursBreakdown(schedule);
        const weekdayHours = WORK_DAYS.map(d => `${d}: ${breakdown[d]}h`).join(', ');
        
        return {
            valid: false,
            error: `Work hours exceed the legal limit of ${MAX_WORK_HOURS_PER_WEEK}h per week! Current schedule: ${totalWorkHours.toFixed(1)}h.`,
            details: `Weekday breakdown: ${weekdayHours}. Consider reducing work hours or spreading them differently. ⚖️`
        };
    }

    return { valid: true, details: `Schedule valid: ${totalWorkHours.toFixed(1)}h/${MAX_WORK_HOURS_PER_WEEK}h (weekdays only)` };
}

/**
 * Validate a single day schedule
 */
export function validateDaySchedule(blocks: ScheduleBlock[]): { valid: boolean; error?: string } {
    // Check for overlapping blocks
    for (let i = 0; i < blocks.length; i++) {
        for (let j = i + 1; j < blocks.length; j++) {
            const block1 = blocks[i];
            const block2 = blocks[j];

            // Check if blocks overlap
            if (
                (block1.startHour < block2.endHour && block1.endHour > block2.startHour) ||
                (block2.startHour < block1.endHour && block2.endHour > block1.startHour)
            ) {
                return {
                    valid: false,
                    error: 'Schedule blocks cannot overlap!'
                };
            }
        }
    }

    // Check valid hour ranges
    for (const block of blocks) {
        if (block.startHour < 0 || block.startHour > 23) {
            return { valid: false, error: 'Start hour must be between 0 and 23' };
        }
        if (block.endHour < 0 || block.endHour > 24) {
            return { valid: false, error: 'End hour must be between 0 and 24' };
        }
        if (block.startHour >= block.endHour) {
            return { valid: false, error: 'Start hour must be before end hour' };
        }
    }

    return { valid: true };
}

/**
 * Create a default weekly schedule
 * Monday-Friday: 9-17 work (8h/day = 40h total, but we'll adjust)
 * Adjusted to 7h/day = 35h/week
 * Saturday-Sunday: Rest/Leisure
 */
export function createDefaultSchedule(): WeeklySchedule {
    const workDaySchedule: DaySchedule = {
        blocks: [
            { startHour: 0, endHour: 8, activity: 'sleep' },
            { startHour: 8, endHour: 9, activity: 'rest' },
            { startHour: 9, endHour: 16, activity: 'work' }, // 7 hours
            { startHour: 16, endHour: 22, activity: 'leisure' },
            { startHour: 22, endHour: 24, activity: 'sleep' },
        ],
    };

    const weekendSchedule: DaySchedule = {
        blocks: [
            { startHour: 0, endHour: 9, activity: 'sleep' },
            { startHour: 9, endHour: 12, activity: 'leisure' },
            { startHour: 12, endHour: 14, activity: 'rest' },
            { startHour: 14, endHour: 22, activity: 'leisure' },
            { startHour: 22, endHour: 24, activity: 'sleep' },
        ],
    };

    return {
        monday: { ...workDaySchedule },
        tuesday: { ...workDaySchedule },
        wednesday: { ...workDaySchedule },
        thursday: { ...workDaySchedule },
        friday: { ...workDaySchedule },
        saturday: { ...weekendSchedule },
        sunday: { ...weekendSchedule },
    };
}

/**
 * Get a color for an activity type (for UI)
 */
export function getActivityColor(activity: ActivityType): string {
    switch (activity) {
        case 'work':
            return '#667eea'; // Purple
        case 'rest':
            return '#84fab0'; // Green
        case 'leisure':
            return '#ffd89b'; // Yellow
        case 'sleep':
            return '#4a5568'; // Gray
        default:
            return '#e0e0e0';
    }
}

/**
 * Get an emoji for an activity type
 */
export function getActivityEmoji(activity: ActivityType): string {
    switch (activity) {
        case 'work':
            return '💼';
        case 'rest':
            return '🌿';
        case 'leisure':
            return '🎮';
        case 'sleep':
            return '😴';
        default:
            return '❓';
    }
}

/**
 * Get a label for an activity type
 */
export function getActivityLabel(activity: ActivityType): string {
    switch (activity) {
        case 'work':
            return 'Work';
        case 'rest':
            return 'Rest';
        case 'leisure':
            return 'Leisure';
        case 'sleep':
            return 'Sleep';
        default:
            return 'Unknown';
    }
}
