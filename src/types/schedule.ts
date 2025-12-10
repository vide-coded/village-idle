export type ActivityType = 'work' | 'rest' | 'leisure' | 'sleep';

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface ScheduleBlock {
    startHour: number; // 0-23
    endHour: number;   // 0-23 (exclusive, so 9-17 means 9:00-16:59)
    activity: ActivityType;
}

export interface DaySchedule {
    blocks: ScheduleBlock[]; // Ordered list
}

export interface WeeklySchedule {
    monday: DaySchedule;
    tuesday: DaySchedule;
    wednesday: DaySchedule;
    thursday: DaySchedule;
    friday: DaySchedule;
    saturday: DaySchedule; // Forced to Rest/Leisure
    sunday: DaySchedule;   // Forced to Rest/Leisure
}

export const DAYS_OF_WEEK: DayOfWeek[] = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
];

export const WEEKEND_DAYS: DayOfWeek[] = ['saturday', 'sunday'];
export const WORK_DAYS: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];

// Constants
export const MAX_WORK_HOURS_PER_WEEK = 35;
export const FATIGUE_GAIN_PER_WORK_HOUR = 2;
export const FATIGUE_LOSS_PER_REST_HOUR = 1.5;
export const FATIGUE_LOSS_PER_SLEEP_HOUR = 3;
