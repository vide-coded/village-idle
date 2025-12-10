# Issue 006: Schedule Validation and Weekend Work Hours Miscounting (FEATURE_006)

## 🚨 Severity: HIGH

## 📋 Feature Reference
**FEATURE_006_Scheduling_System** - RG-002 & RG-003: Work hour limits and weekend restrictions

## 🔍 Issue Description

The schedule validation in `scheduleUtils.ts` has a critical flaw: it correctly **rejects** work blocks on weekends, but it **still counts them** toward the 35-hour weekly limit during validation.

### The Bug:

```typescript
// In scheduleUtils.ts - validateSchedule function
export function validateSchedule(schedule: WeeklySchedule): { valid: boolean; error?: string } {
    // Check weekend work restriction
    for (const day of WEEKEND_DAYS) {
        const daySchedule = schedule[day];
        for (const block of daySchedule.blocks) {
            if (block.activity === 'work') {
                return {
                    valid: false,
                    error: "C'est le weekend ! No work allowed on Saturday and Sunday."
                };
            }
        }
    }

    // ⚠️ BUG: This calculation includes weekend work hours
    // even though they were just rejected above
    const totalWorkHours = calculateTotalWorkHours(schedule);
    if (totalWorkHours > MAX_WORK_HOURS_PER_WEEK) {
        return {
            valid: false,
            error: `Work hours exceed legal limit! ${totalWorkHours}h > ${MAX_WORK_HOURS_PER_WEEK}h per week.`
        };
    }

    return { valid: true };
}
```

The function `calculateTotalWorkHours` iterates over ALL days including weekends:

```typescript
export function calculateTotalWorkHours(schedule: WeeklySchedule): number {
    let totalHours = 0;

    for (const day of DAYS_OF_WEEK) { // ⚠️ Includes saturday & sunday
        const daySchedule = schedule[day];
        for (const block of daySchedule.blocks) {
            if (block.activity === 'work') {
                totalHours += (block.endHour - block.startHour);
            }
        }
    }

    return totalHours;
}
```

### Why This Matters:

While the weekend check prevents saving invalid schedules, the miscounting causes confusing error messages:

**Scenario**:
1. User creates schedule: Mon-Fri 9am-5pm (8h/day = 40h total)
2. User tries to add 1h work on Saturday
3. First check catches it: ❌ "C'est le weekend!"
4. User removes Saturday work
5. Schedule now has 40h Mon-Fri
6. Validation calculates: 40h > 35h
7. Error: ❌ "Work hours exceed legal limit! 40h > 35h"

The error message is correct, but **user might have thought the weekend hours were the problem** when really they just have too many weekday hours.

### Additional Issue: Default Schedule Violation

The default schedule created by `createDefaultSchedule()` has each workday at **7 hours** (9am-4pm):

```typescript
const workDaySchedule: DaySchedule = {
    blocks: [
        { startHour: 0, endHour: 8, activity: 'sleep' },
        { startHour: 8, endHour: 9, activity: 'rest' },
        { startHour: 9, endHour: 16, activity: 'work' }, // 7 hours
        { startHour: 16, endHour: 22, activity: 'leisure' },
        { startHour: 22, endHour: 24, activity: 'sleep' },
    ],
};
```

7 hours × 5 days = **35 hours** ✅ (This is correct!)

But users might want 8h/day × 5 days = 40h, which **violates the 35h rule**. The spec says 35h is a **hard limit** (RG-002).

**Question for Product Owner**: Is this intentional? Should we:
- A) Keep 35h limit (enforces work-life balance theme)
- B) Raise to 40h (more standard full-time)
- C) Make it configurable per game difficulty/settings

## 📍 Affected Files

- `/src/utils/scheduleUtils.ts` - `calculateTotalWorkHours` and `validateSchedule` functions
- `/src/types/schedule.ts` - `MAX_WORK_HOURS_PER_WEEK` constant

## 🎯 Expected Implementation

### Fix 1: Calculate Work Hours Excluding Weekends

```typescript
export function calculateTotalWorkHours(schedule: WeeklySchedule): number {
    let totalHours = 0;

    // ⭐ Only count work days (Mon-Fri)
    for (const day of WORK_DAYS) { // Use WORK_DAYS instead of DAYS_OF_WEEK
        const daySchedule = schedule[day];
        for (const block of daySchedule.blocks) {
            if (block.activity === 'work') {
                totalHours += (block.endHour - block.startHour);
            }
        }
    }

    return totalHours;
}
```

### Fix 2: Clarify Validation Order and Messages

```typescript
export function validateSchedule(schedule: WeeklySchedule): { valid: boolean; error?: string } {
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
        return {
            valid: false,
            error: `Work hours exceed the legal limit of ${MAX_WORK_HOURS_PER_WEEK}h per week! ` +
                   `Current schedule: ${totalWorkHours}h. ` +
                   `Consider reducing work hours or spreading them differently. ⚖️`
        };
    }

    return { valid: true };
}
```

### Fix 3: Add Helper to Show Remaining Hours

```typescript
/**
 * Calculate how many work hours can still be added to a schedule
 */
export function getRemainingWorkHours(schedule: WeeklySchedule): number {
    const current = calculateTotalWorkHours(schedule);
    return Math.max(0, MAX_WORK_HOURS_PER_WEEK - current);
}

/**
 * Get detailed work hours breakdown by day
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
```

## 💡 UI Enhancement Recommendation

When editing schedules in the UI, show a live counter:

```
Work Hours This Week: 28 / 35 hours
Remaining: 7 hours available
```

And in the day-by-day editor:

```
Monday:    7h 💼
Tuesday:   7h 💼
Wednesday: 7h 💼
Thursday:  7h 💼
Friday:    0h ⚠️ (7h available)
Saturday:  0h 🏖️ (Weekend - No work allowed)
Sunday:    0h 🏖️ (Weekend - No work allowed)
```

## 🧪 Test Cases

```typescript
describe('Schedule Validation', () => {
    test('should reject weekend work', () => {
        const schedule = createDefaultSchedule();
        schedule.saturday.blocks = [
            { startHour: 9, endHour: 12, activity: 'work' }
        ];
        
        const result = validateSchedule(schedule);
        expect(result.valid).toBe(false);
        expect(result.error).toContain('weekend');
    });
    
    test('should only count weekday hours toward 35h limit', () => {
        const schedule = createDefaultSchedule();
        
        // Try to add weekend work (should be rejected first)
        schedule.saturday.blocks = [
            { startHour: 9, endHour: 17, activity: 'work' } // 8h
        ];
        
        const result1 = validateSchedule(schedule);
        expect(result1.valid).toBe(false);
        expect(result1.error).toContain('weekend');
        
        // Remove weekend work
        schedule.saturday.blocks = [
            { startHour: 9, endHour: 17, activity: 'leisure' }
        ];
        
        // Now check total hours (should be 35h from Mon-Fri only)
        const totalHours = calculateTotalWorkHours(schedule);
        expect(totalHours).toBe(35); // 7h × 5 days
        
        const result2 = validateSchedule(schedule);
        expect(result2.valid).toBe(true);
    });
    
    test('should reject 36h even if all on weekdays', () => {
        const schedule = createDefaultSchedule();
        
        // Modify Friday to 8h instead of 7h
        schedule.friday.blocks[2] = { startHour: 9, endHour: 17, activity: 'work' };
        
        const result = validateSchedule(schedule);
        expect(result.valid).toBe(false);
        expect(result.error).toContain('36h > 35h');
    });
});
```

## 📊 Impact Assessment

**Blocking**: Medium - Users can create confusing schedules
**Workaround**: None - Validation prevents saving
**User Impact**: High - Error messages are misleading
**Gameplay**: Medium - Affects core scheduling mechanic

## 🔗 Related Issues
- ISSUE_007 (Dev mode bypasses schedule checks entirely)
- ISSUE_010 (No visual schedule editor in UI yet)
