# Issue 007: Dev Mode Bypass Breaks Scheduling System Testing (FEATURE_006 & 007)

## 🚨 Severity: HIGH (for development/testing)

## 📋 Feature Reference
**FEATURE_006_Scheduling_System** & **FEATURE_007_Job_Assignment** - Production during work hours only

## 🔍 Issue Description

The production system has a hardcoded "dev mode" bypass that completely disables the core scheduling mechanic:

```typescript
// In utils/productionUtils.ts - canProduce function
export function canProduce(
    building: Building,
    villager: Villager | null,
    currentActivity: string | null
): boolean {
    // ... other checks ...
    
    // Worker must be in 'work' activity (disabled in dev mode)
    const isDev = import.meta.env.DEV;
    if (!isDev && currentActivity !== 'work') {
        return false;
    }
    
    // ... other checks ...
}
```

And in the building store:

```typescript
// In buildingStore.ts - processProduction
processProduction: async () => {
    const isDev = import.meta.env.DEV;
    console.log('🏭 Production loop running...');
    if (isDev) {
        console.log('🔧 DEV MODE: Schedule checks disabled - villagers work 24/7');
    }
    // ...
}
```

### Why This Is Problematic:

1. **Can't Test Scheduling in Development**
   - Developers can't verify the 35-hour week mechanic works
   - Can't test weekend lockout
   - Can't test fatigue accumulation from work vs rest
   - Feature #006 is effectively untestable during development

2. **Different Behavior in Prod vs Dev**
   - Code behaves completely differently based on environment
   - Risk of shipping bugs that only appear in production
   - Violates principle: "Test what you ship, ship what you test"

3. **Fatigue System Broken in Dev**
   - Villagers work 24/7 → should have 100% fatigue instantly
   - But `useVillagerFatigueUpdater` still runs → fatigue oscillates randomly
   - Produces unrealistic test data

4. **No Way to Toggle**
   - Can't enable schedule checks during development for testing
   - Forces developers to build and test in production mode
   - Slows down development cycle

## 📍 Affected Files

- `/src/utils/productionUtils.ts` - `canProduce` function (lines ~39-42)
- `/src/store/buildingStore.ts` - `processProduction` action (lines ~239-243)
- `/src/hooks/useVillagerFatigueUpdater.ts` - Presumably still runs in dev mode

## 🎯 Expected Implementation

### Solution 1: Feature Flag in Game Settings (Recommended)

Add a debug setting that can be toggled in-game:

```typescript
// In store/gameStore.ts
interface GameSettings {
    // ... existing settings
    debugMode: {
        disableScheduleChecks: boolean;
        unlimitedResources: boolean;
        instantBuilding: boolean;
    };
}

const DEFAULT_SETTINGS: GameSettings = {
    // ... existing defaults
    debugMode: {
        disableScheduleChecks: false, // Default OFF even in dev
        unlimitedResources: false,
        instantBuilding: false,
    },
};
```

Then in production utils:

```typescript
export function canProduce(
    building: Building,
    villager: Villager | null,
    currentActivity: string | null
): boolean {
    // ... other checks ...
    
    // Check if schedule checks are enabled
    const { settings } = useGameStore.getState();
    const scheduleChecksEnabled = !settings.debugMode.disableScheduleChecks;
    
    if (scheduleChecksEnabled && currentActivity !== 'work') {
        return false;
    }
    
    // ... rest of checks ...
}
```

Add a debug panel in UI (Ctrl+Shift+D):

```tsx
function DebugPanel() {
    const { settings, updateSettings } = useGameStore();
    const [isOpen, setIsOpen] = useState(false);
    
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'D') {
                setIsOpen(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);
    
    if (!isOpen) return null;
    
    return (
        <div className="fixed top-4 right-4 bg-black/90 p-4 rounded-lg text-white">
            <h3 className="font-bold mb-2">Debug Settings</h3>
            <label className="flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={settings.debugMode.disableScheduleChecks}
                    onChange={(e) => updateSettings({
                        debugMode: {
                            ...settings.debugMode,
                            disableScheduleChecks: e.target.checked
                        }
                    })}
                />
                Disable Schedule Checks (24/7 work)
            </label>
            <label className="flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={settings.debugMode.unlimitedResources}
                    onChange={(e) => updateSettings({
                        debugMode: {
                            ...settings.debugMode,
                            unlimitedResources: e.target.checked
                        }
                    })}
                />
                Unlimited Resources
            </label>
            <label className="flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={settings.debugMode.instantBuilding}
                    onChange={(e) => updateSettings({
                        debugMode: {
                            ...settings.debugMode,
                            instantBuilding: e.target.checked
                        }
                    })}
                />
                Instant Building
            </label>
        </div>
    );
}
```

### Solution 2: Environment Variable with Override (Simpler)

Keep the dev mode check but allow override via setting:

```typescript
// In .env.development
VITE_ENABLE_SCHEDULE_CHECKS=false

// In .env.development.local (ignored by git, per-developer)
VITE_ENABLE_SCHEDULE_CHECKS=true  # Developer can override
```

```typescript
const scheduleChecksEnabled = import.meta.env.VITE_ENABLE_SCHEDULE_CHECKS === 'true' 
    || import.meta.env.PROD;

if (scheduleChecksEnabled && currentActivity !== 'work') {
    return false;
}
```

### Solution 3: URL Parameter (Quick Testing)

```typescript
const urlParams = new URLSearchParams(window.location.search);
const disableSchedule = urlParams.get('debug_schedule') === 'false';

if (!disableSchedule && currentActivity !== 'work') {
    return false;
}

// Usage: http://localhost:5173/?debug_schedule=false
```

## 💡 Recommendation

**Use Solution 1 (Feature Flag)** because:
- ✅ Toggle-able at runtime (no rebuild needed)
- ✅ Can test with/without in same session
- ✅ Explicit and visible (debug panel)
- ✅ Extensible for other debug features
- ✅ Default state is "realistic" (schedule checks enabled)

**Critical**: The default should be **schedule checks ENABLED** even in dev mode. Developers should have to consciously disable them if needed.

## 🧪 Testing Impact

### Current State:
```bash
npm run dev
# → Villagers work 24/7, scheduling system untested
```

### After Fix:
```bash
npm run dev
# → Villagers follow schedules (realistic behavior)
# → Press Ctrl+Shift+D to open debug panel if needed
# → Toggle "Disable Schedule Checks" for rapid testing
```

### Test Cases to Add:

```typescript
describe('Production with Schedule Checks', () => {
    beforeEach(() => {
        // Ensure schedule checks are enabled
        useGameStore.getState().updateSettings({
            debugMode: { disableScheduleChecks: false }
        });
    });
    
    test('villager should not produce during rest hours', () => {
        const villager = createTestVillager();
        villager.schedule = {
            // ... schedule with rest at current time
        };
        
        const building = createTestBuilding();
        const activity = 'rest';
        
        expect(canProduce(building, villager, activity)).toBe(false);
    });
    
    test('villager should produce during work hours', () => {
        const villager = createTestVillager();
        const building = createTestBuilding();
        const activity = 'work';
        
        expect(canProduce(building, villager, activity)).toBe(true);
    });
});
```

## 📊 Impact Assessment

**Blocking**: High - Can't properly test core game mechanic (FEATURE_006)
**Workaround**: Build in production mode for testing (slow)
**Developer Impact**: High - Wastes time, hides bugs
**User Impact**: Indirect - Untested code ships with bugs

## 🔗 Related Issues
- ISSUE_006 (Schedule validation issues can't be tested in dev)
- ISSUE_002 (Debug settings should be in gameStore)
- ISSUE_011 (Fatigue system behaves incorrectly in dev mode)
