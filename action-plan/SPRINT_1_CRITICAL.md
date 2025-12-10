# 🚨 Sprint 1: Critical Fixes (Week 1)

**Duration**: 5 days  
**Goal**: Fix game-breaking bugs, core mechanics functional  
**Team Size**: 2-3 developers (1 Senior, 1 Mid, 1 Junior)

---

## 📋 Sprint Overview

| Issue | Priority | Effort | Assignee | Blocks |
|-------|----------|--------|----------|--------|
| [ISSUE_007](../code-review/ISSUE_007_dev_mode_bypass_breaks_testing.md) | 🔴 Critical | 6h | Junior | Testing |
| [ISSUE_008](../code-review/ISSUE_008_transformation_building_no_consumption.md) | 🔴 Critical | 2d | Mid | Economy |
| [ISSUE_009](../code-review/ISSUE_009_research_effects_not_applied.md) | 🔴 Critical | 1-2d | Senior | Progression |
| [ISSUE_006](../code-review/ISSUE_006_schedule_validation_weekend_bug.md) | 🟡 High | 4h | Junior | UX |

**Total Effort**: ~5 days  
**Parallel Work**: Yes (issues are independent)

---

## 📅 Day-by-Day Plan

### Day 1 (Monday)

#### Morning: Sprint Kickoff
- [ ] Team reads all issue documents
- [ ] Assign tasks based on skill level
- [ ] Set up feature branches
- [ ] Confirm Firebase setup NOT needed yet (Sprint 2)

#### Junior Dev: ISSUE_007 (Dev Mode Toggle)
**Time**: 6 hours  
**Branch**: `fix/issue-007-dev-mode-toggle`

**Implementation Steps**:

1. **Add Debug Settings Interface** (`src/types/settings.ts`):
```typescript
export interface DebugSettings {
  disableScheduleChecks: boolean;
  disableResourceConsumption: boolean;
  unlockAllBuildings: boolean;
  fastProduction: boolean; // 10x speed
  godMode: boolean; // Infinite resources
}

export interface GameSettings {
  // Existing settings...
  debug: DebugSettings;
}
```

2. **Update Game Store** (`src/store/gameStore.ts`):
```typescript
interface GameState {
  lastSaveTime: number;
  settings: GameSettings; // Add this
}

const DEFAULT_SETTINGS: GameSettings = {
  debug: {
    disableScheduleChecks: false,
    disableResourceConsumption: false,
    unlockAllBuildings: false,
    fastProduction: false,
    godMode: false,
  }
};

// Add actions
toggleDebugSetting: (key: keyof DebugSettings) => {
  set(state => ({
    settings: {
      ...state.settings,
      debug: {
        ...state.settings.debug,
        [key]: !state.settings.debug[key]
      }
    }
  }));
}
```

3. **Update Production Utils** (`src/utils/productionUtils.ts`):
```typescript
// FIND THIS:
if (import.meta.env.DEV) {
    return true; // ❌ Remove this!
}

// REPLACE WITH:
import { useGameStore } from '../store/gameStore';

export function canAssign(building: Building, villager: Villager): boolean {
    // ... existing checks ...
    
    // Debug bypass (toggleable)
    if (useGameStore.getState().settings.debug.disableScheduleChecks) {
        console.log('⚠️ DEBUG: Schedule checks disabled');
        return true;
    }
    
    // ... rest of validation ...
}
```

4. **Create Debug Panel Component** (`src/components/ui/DebugPanel.tsx`):
```typescript
import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const settings = useGameStore(state => state.settings.debug);
  const toggleSetting = useGameStore(state => state.toggleDebugSetting);
  
  // Only show in development
  if (import.meta.env.PROD) return null;
  
  // Keyboard shortcut: Ctrl+Shift+D
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);
  
  if (!isOpen) {
    return (
      <button 
        className="fixed bottom-4 right-4 bg-red-500 text-white px-3 py-1 rounded"
        onClick={() => setIsOpen(true)}
      >
        🐛 Debug
      </button>
    );
  }
  
  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-4 rounded-lg shadow-lg z-50">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold">🐛 Debug Settings</h3>
        <button onClick={() => setIsOpen(false)}>✖️</button>
      </div>
      
      <div className="space-y-2">
        <label className="flex items-center gap-2">
          <input 
            type="checkbox" 
            checked={settings.disableScheduleChecks}
            onChange={() => toggleSetting('disableScheduleChecks')}
          />
          Disable Schedule Checks
        </label>
        
        <label className="flex items-center gap-2">
          <input 
            type="checkbox" 
            checked={settings.disableResourceConsumption}
            onChange={() => toggleSetting('disableResourceConsumption')}
          />
          Disable Resource Consumption
        </label>
        
        <label className="flex items-center gap-2">
          <input 
            type="checkbox" 
            checked={settings.unlockAllBuildings}
            onChange={() => toggleSetting('unlockAllBuildings')}
          />
          Unlock All Buildings
        </label>
        
        <label className="flex items-center gap-2">
          <input 
            type="checkbox" 
            checked={settings.fastProduction}
            onChange={() => toggleSetting('fastProduction')}
          />
          Fast Production (10x)
        </label>
        
        <label className="flex items-center gap-2">
          <input 
            type="checkbox" 
            checked={settings.godMode}
            onChange={() => toggleSetting('godMode')}
          />
          God Mode (Infinite Resources)
        </label>
      </div>
      
      <p className="text-xs text-gray-400 mt-3">
        Hotkey: Ctrl+Shift+D
      </p>
    </div>
  );
}
```

5. **Add to App** (`src/App.tsx`):
```typescript
import { DebugPanel } from './components/ui/DebugPanel';

function App() {
  return (
    <>
      {/* Existing components */}
      <DebugPanel />
    </>
  );
}
```

**Testing**:
- [ ] Press Ctrl+Shift+D, debug panel opens
- [ ] Enable "Disable Schedule Checks"
- [ ] Try to assign villager with invalid schedule
- [ ] Should succeed with warning in console
- [ ] Disable the setting, try again
- [ ] Should fail with validation error

**PR Title**: `fix: Add toggleable debug settings (ISSUE_007)`

---

#### Mid Dev: Start ISSUE_008 (Transformation Consumption)
**Time**: 2 days  
**Branch**: `fix/issue-008-transformation-consumption`

**Day 1 Tasks** (4 hours):

1. **Update Building Types** (`src/types/building.ts`):
```typescript
export interface BuildingLevelStats {
  cost: { resource: ResourceType; amount: number }[];
  productionRate?: number;
  consumption?: { resource: ResourceType; amount: number }[]; // ⭐ NEW
  consumptionRatio?: number; // ⭐ NEW (default 1.0)
  storageCapacity?: number;
  residentCapacity?: number;
  buildTime: number;
}
```

2. **Update Building Config** (`src/config/buildings.ts`):

Add consumption to Bakery:
```typescript
bakery: {
  id: 'bakery',
  name: 'Bakery',
  description: 'Transforms wheat into bread',
  category: 'transformation',
  // ... existing fields ...
  levels: {
    1: {
      cost: [
        { resource: 'wood', amount: 20 },
        { resource: 'stone', amount: 10 },
      ],
      productionRate: 360, // 360 bread per hour
      consumption: [ // ⭐ NEW
        { resource: 'wheat', amount: 360 }
      ],
      consumptionRatio: 1.0, // 1 wheat → 1 bread
      buildTime: 10,
    },
    2: {
      cost: [
        { resource: 'wood', amount: 40 },
        { resource: 'stone', amount: 20 },
      ],
      productionRate: 540, // Level 2: 50% boost
      consumption: [
        { resource: 'wheat', amount: 540 }
      ],
      consumptionRatio: 1.0,
      buildTime: 15,
    },
    // Level 3 if exists...
  },
}
```

Add consumption to Sawmill:
```typescript
sawmill: {
  id: 'sawmill',
  name: 'Sawmill',
  description: 'Processes raw wood into planks (2:1 ratio)',
  category: 'transformation',
  // ... existing fields ...
  levels: {
    1: {
      cost: [
        { resource: 'wood', amount: 25 },
        { resource: 'stone', amount: 15 },
      ],
      productionRate: 360, // 360 planks per hour
      consumption: [ // ⭐ NEW
        { resource: 'wood', amount: 720 } // 2 wood → 1 plank
      ],
      consumptionRatio: 0.5, // Less output than input
      buildTime: 12,
    },
    // ... other levels
  },
}
```

**End of Day 1**: Types updated, config updated, ready for logic

---

### Day 2 (Tuesday)

#### Mid Dev: Continue ISSUE_008 (Implementation)
**Time**: 8 hours

3. **Create Consumption Utils** (`src/utils/consumptionUtils.ts` - new file):
```typescript
import type { Building, BuildingLevelStats } from '../types/building';
import type { ResourceType } from '../types/resources';
import { useResourceStore } from '../store/resourceStore';
import { useGameStore } from '../store/gameStore';
import { getBuildingDefinition } from '../config/buildings';

/**
 * Check if building has enough input resources
 */
export function hasInputResources(building: Building): boolean {
  const definition = getBuildingDefinition(building.type);
  const levelStats = definition.levels[building.level];
  
  if (!levelStats.consumption) {
    return true; // No consumption required
  }
  
  const resourceStore = useResourceStore.getState();
  
  // Check each required input
  for (const { resource, amount } of levelStats.consumption) {
    const available = resourceStore.inventory[resource];
    
    // Need at least 1 second worth of production input
    const perSecondAmount = amount / 3600;
    
    if (available < perSecondAmount) {
      return false;
    }
  }
  
  return true;
}

/**
 * Calculate how much we can produce based on available inputs
 * Returns scale factor (0.0 to 1.0)
 */
export function getProductionLimitFromInputs(
  building: Building,
  deltaTimeMs: number,
  efficiency: number
): number {
  const definition = getBuildingDefinition(building.type);
  const levelStats = definition.levels[building.level];
  
  if (!levelStats.consumption) {
    return 1.0; // No limits
  }
  
  // Check if debug mode disables consumption
  const debugSettings = useGameStore.getState().settings?.debug;
  if (debugSettings?.disableResourceConsumption) {
    console.log('⚠️ DEBUG: Resource consumption disabled');
    return 1.0;
  }
  
  const resourceStore = useResourceStore.getState();
  let minScaleFactor = 1.0;
  
  for (const { resource, amount } of levelStats.consumption) {
    const consumptionRate = amount / (60 * 60 * 1000); // Per millisecond
    const required = consumptionRate * deltaTimeMs * efficiency;
    const available = resourceStore.inventory[resource];
    
    if (available < required) {
      // Scale down production
      const scaleFactor = available / required;
      minScaleFactor = Math.min(minScaleFactor, scaleFactor);
    }
  }
  
  return minScaleFactor;
}

/**
 * Consume input resources for production
 * Returns true if resources were consumed successfully
 */
export function consumeInputResources(
  building: Building,
  deltaTimeMs: number,
  efficiency: number,
  productionScale: number
): boolean {
  const definition = getBuildingDefinition(building.type);
  const levelStats = definition.levels[building.level];
  
  if (!levelStats.consumption) {
    return true; // No consumption needed
  }
  
  // Check debug mode
  const debugSettings = useGameStore.getState().settings?.debug;
  if (debugSettings?.disableResourceConsumption) {
    return true; // Bypass consumption
  }
  
  const resourceStore = useResourceStore.getState();
  
  // Consume each input
  for (const { resource, amount } of levelStats.consumption) {
    const consumptionRate = amount / (60 * 60 * 1000); // Per millisecond
    const toConsume = consumptionRate * deltaTimeMs * efficiency * productionScale;
    
    if (toConsume > 0) {
      resourceStore.removeResource(resource as ResourceType, toConsume);
      console.log(`  📥 Consumed ${toConsume.toFixed(2)} ${resource}`);
    }
  }
  
  return true;
}
```

4. **Update Production Utils** (`src/utils/productionUtils.ts`):
```typescript
import { 
  hasInputResources, 
  getProductionLimitFromInputs, 
  consumeInputResources 
} from './consumptionUtils';

export function canProduce(
  building: Building,
  villager: Villager | null,
  currentActivity: string | null
): boolean {
  // ... existing checks ...
  
  // ⭐ NEW: Check input resources
  if (!hasInputResources(building)) {
    return false;
  }
  
  // ... existing storage check ...
  
  return true;
}
```

5. **Update Building Store** (`src/store/buildingStore.ts`):
```typescript
import { 
  getProductionLimitFromInputs, 
  consumeInputResources 
} from '../utils/consumptionUtils';

// In processProduction method:
if (canProduce(building, villager, currentActivity)) {
  const resourceType = getProducedResource(building);
  
  if (resourceType && (resourceType as string) in resourceStore.inventory) {
    const efficiency = calculateEfficiency(villager, building, resourceType || undefined);
    const deltaTime = now - building.lastProductionTick;
    
    // ⭐ NEW: Check input limitations
    const productionScale = getProductionLimitFromInputs(building, deltaTime, efficiency);
    
    if (productionScale > 0) {
      // Calculate production
      const baseProduction = calculateProduction(building, efficiency, deltaTime);
      const actualProduction = baseProduction * productionScale;
      
      // ⭐ NEW: Consume inputs
      const consumed = consumeInputResources(building, deltaTime, efficiency, productionScale);
      
      if (consumed) {
        // Add output
        resourceStore.addResource(resourceType as ResourceType, actualProduction);
        console.log(`  ✅ Produced ${actualProduction.toFixed(2)} ${resourceType}`);
        
        if (productionScale < 1.0) {
          console.log(`  ⚠️ Production limited to ${(productionScale * 100).toFixed(0)}% (insufficient inputs)`);
        }
        
        productionCount++;
        
        // Award XP
        const xp = calculateProductionXP(actualProduction);
        if (xp > 0) {
          villagerStore.addXP(building.assignedVillagerId, xp);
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
  }
}
```

**Testing Day 2**:
- [ ] Create bakery, assign villager
- [ ] Add 1000 wheat to inventory
- [ ] Wait 1 minute (or speed up time in debug)
- [ ] Check console: Should see wheat being consumed
- [ ] Check inventory: Bread increases, wheat decreases
- [ ] Run out of wheat
- [ ] Production should stop with "missing input resources" message

**End of Day 2**: Core functionality complete

---

#### Senior Dev: Start ISSUE_009 (Research Effects)
**Time**: 1-2 days  
**Branch**: `fix/issue-009-research-effects`

**Day 2 Tasks** (4 hours):

1. **Audit Research Store** (`src/store/researchStore.ts`):
- [ ] Check if `getTechBonuses()` works correctly
- [ ] Check if `getUnlockedBuildings()` works correctly
- [ ] Check if `getUnlockedFeatures()` works correctly

2. **Create/Update Technologies Config** (`src/config/technologies.ts`):
```typescript
import type { TechNode } from '../types/research';

export const TECHNOLOGIES: Record<string, TechNode> = {
  agriculture_1: {
    id: 'agriculture_1',
    name: 'Basic Agriculture',
    description: 'Improves wheat farm production by 10%',
    cost: [
      { resource: 'wheat', amount: 100 },
      { resource: 'wood', amount: 50 },
    ],
    duration: 30, // seconds
    prerequisites: [],
    effects: [
      { type: 'production_bonus', resource: 'wheat', value: 0.1 }
    ],
  },
  
  forestry_1: {
    id: 'forestry_1',
    name: 'Forestry Techniques',
    description: 'Improves logging camp production by 15%',
    cost: [
      { resource: 'wood', amount: 100 },
    ],
    duration: 30,
    prerequisites: [],
    effects: [
      { type: 'production_bonus', resource: 'wood', value: 0.15 }
    ],
  },
  
  mining_1: {
    id: 'mining_1',
    name: 'Mining Techniques',
    description: 'Improves stone mine production by 15%',
    cost: [
      { resource: 'stone', amount: 100 },
    ],
    duration: 30,
    prerequisites: [],
    effects: [
      { type: 'production_bonus', resource: 'stone', value: 0.15 }
    ],
  },
  
  // Add 3-5 more technologies for testing
};

export function getTechnologyById(id: string): TechNode | null {
  return TECHNOLOGIES[id] || null;
}

export function getAllTechnologies(): TechNode[] {
  return Object.values(TECHNOLOGIES);
}
```

**End of Day 2**: Technologies defined, ready for integration

---

### Day 3 (Wednesday)

#### Mid Dev: Finish ISSUE_008 (UI + Testing)
**Time**: 4 hours

6. **Add UI Indicators** (`src/components/building/BuildingInfoPanel.tsx`):
```typescript
// Inside building info panel, after production rate display:

{definition.category === 'transformation' && levelStats.consumption && (
  <div className="mt-3 p-2 bg-yellow-900/30 border border-yellow-500/50 rounded">
    <h4 className="text-sm font-semibold text-yellow-400 mb-1">
      ⚙️ Requires Inputs:
    </h4>
    <div className="space-y-1">
      {levelStats.consumption.map(({ resource, amount }) => (
        <div key={resource} className="flex items-center gap-2 text-sm">
          <span>{RESOURCES[resource].emoji}</span>
          <span>{amount}/hour {RESOURCES[resource].name}</span>
        </div>
      ))}
    </div>
    {!hasInputResources(building) && (
      <p className="text-xs text-red-400 mt-2">
        ⚠️ Missing input resources - production stopped
      </p>
    )}
  </div>
)}
```

7. **Final Testing**:
- [ ] All transformation buildings show consumption UI
- [ ] Production works when resources available
- [ ] Production stops when resources run out
- [ ] Correct ratios (1:1 for bakery, 2:1 for sawmill)
- [ ] Debug mode bypass works
- [ ] Console logs are helpful

**PR Title**: `fix: Implement transformation building resource consumption (ISSUE_008)`

---

#### Senior Dev: Continue ISSUE_009 (Integration)
**Time**: 8 hours

3. **Verify Production Bonus Application** (`src/utils/productionUtils.ts`):

The current implementation should already work! But add logging:

```typescript
// In calculateEfficiency function:
if (resourceType) {
  const techBonuses = useResearchStore.getState().getTechBonuses();
  const researchBonus = techBonuses[resourceType] || 0;
  
  if (researchBonus > 0) {
    const beforeBonus = efficiency;
    efficiency *= (1 + researchBonus);
    console.log(
      `🔬 Research bonus for ${resourceType}: ` +
      `+${(researchBonus * 100).toFixed(0)}% ` +
      `(${beforeBonus.toFixed(2)} → ${efficiency.toFixed(2)})`
    );
  }
}
```

4. **Gate Buildings Behind Research**:

Create mapping:
```typescript
// In config/buildings.ts or new file
export const BUILDING_RESEARCH_REQUIREMENTS: Record<string, string | null> = {
  // Basic buildings: Always available
  wheat_farm: null,
  forest: null,
  stone_mine: null,
  well: null,
  house_small: null,
  warehouse: null,
  
  // Transformation: Need research
  bakery: 'milling_tech', // Add this tech
  sawmill: 'woodworking', // Add this tech
  
  // Advanced housing
  house_medium: 'advanced_housing',
  
  // etc.
};
```

Update BuildMenu:
```typescript
// In BuildMenu.tsx
const unlockedBuildings = useResearchStore(state => state.getUnlockedBuildings());

const availableBuildings = Object.values(BUILDINGS).filter(building => {
  const requiredTech = BUILDING_RESEARCH_REQUIREMENTS[building.id];
  
  if (!requiredTech) return true; // Always available
  
  return unlockedBuildings.includes(building.id);
});
```

5. **Add Research Notifications**:
```typescript
// In researchStore.ts completeResearch:
completeResearch: (techId: string) => {
  // ... existing code ...
  
  const tech = getTechnologyById(techId);
  
  if (tech && typeof window !== 'undefined') {
    // Show toast notification
    window.dispatchEvent(new CustomEvent('game-notification', {
      detail: {
        type: 'research-complete',
        message: `Research Complete: ${tech.name}`,
        effects: tech.effects.map(e => {
          if (e.type === 'production_bonus') {
            return `+${(e.value * 100)}% ${e.resource} production`;
          }
          if (e.type === 'unlock_building') {
            return `Unlocked: ${e.buildingId}`;
          }
          return '';
        }).filter(Boolean)
      }
    }));
  }
}
```

**Testing**:
- [ ] Complete agriculture_1 research
- [ ] Check wheat production increases by 10%
- [ ] Complete a building unlock research
- [ ] Verify building appears in menu
- [ ] Notification shows on completion

---

### Day 4 (Thursday)

#### Junior Dev: ISSUE_006 (Schedule Validation Fix)
**Time**: 4 hours  
**Branch**: `fix/issue-006-schedule-validation`

**Implementation**:

1. **Fix Weekend Validation** (`src/utils/scheduleUtils.ts`):

Find this logic:
```typescript
export function validateScheduleCompliance(
  schedule: Schedule,
  weekendWork: boolean
): { valid: boolean; message: string; weeklyHours: number } {
  let totalMinutes = 0;
  
  Object.entries(schedule).forEach(([day, slots]) => {
    // Current bug: Counts ALL days
    slots.forEach(slot => {
      totalMinutes += calculateSlotDuration(slot);
    });
  });
  
  const weeklyHours = totalMinutes / 60;
  
  // ... rest of validation
}
```

Replace with:
```typescript
export function validateScheduleCompliance(
  schedule: Schedule,
  weekendWork: boolean
): { valid: boolean; message: string; weeklyHours: number; weekdayHours: number; weekendHours: number } {
  let weekdayMinutes = 0;
  let weekendMinutes = 0;
  
  const WEEKEND_DAYS = ['saturday', 'sunday'];
  
  Object.entries(schedule).forEach(([day, slots]) => {
    const isWeekend = WEEKEND_DAYS.includes(day.toLowerCase());
    
    slots.forEach(slot => {
      const duration = calculateSlotDuration(slot);
      
      if (isWeekend) {
        weekendMinutes += duration;
      } else {
        weekdayMinutes += duration;
      }
    });
  });
  
  const weekdayHours = weekdayMinutes / 60;
  const weekendHours = weekendMinutes / 60;
  const totalHours = weekdayHours + weekendHours;
  
  // Validate: Weekday hours must be <= 35h
  if (weekdayHours > 35) {
    return {
      valid: false,
      message: `Weekday work hours exceed limit: ${weekdayHours.toFixed(1)}h/35h (Weekend hours: ${weekendHours.toFixed(1)}h not counted)`,
      weeklyHours: totalHours,
      weekdayHours,
      weekendHours
    };
  }
  
  // Weekend work hours don't count toward 35h limit
  // But warn user if they exist
  if (weekendHours > 0 && !weekendWork) {
    return {
      valid: false,
      message: `Weekend work not allowed (${weekendHours.toFixed(1)}h scheduled on Sat/Sun)`,
      weeklyHours: totalHours,
      weekdayHours,
      weekendHours
    };
  }
  
  return {
    valid: true,
    message: `Schedule valid: ${weekdayHours.toFixed(1)}h weekdays${weekendHours > 0 ? ` + ${weekendHours.toFixed(1)}h weekends` : ''}`,
    weeklyHours: totalHours,
    weekdayHours,
    weekendHours
  };
}
```

2. **Update UI Display**:
```typescript
// In ScheduleEditor or wherever validation is shown:
const validation = validateScheduleCompliance(schedule, weekendWork);

<div className="validation-result">
  {validation.valid ? (
    <div className="text-green-400">
      ✅ {validation.message}
    </div>
  ) : (
    <div className="text-red-400">
      ❌ {validation.message}
    </div>
  )}
  
  <div className="text-sm text-gray-400 mt-1">
    Weekdays: {validation.weekdayHours.toFixed(1)}h / 35h
    {validation.weekendHours > 0 && (
      <> | Weekends: {validation.weekendHours.toFixed(1)}h</>
    )}
  </div>
</div>
```

**Testing**:
- [ ] Create schedule: Mon-Fri 8am-5pm (35h) → Valid
- [ ] Add Sat 8am-12pm → Warning (weekend work)
- [ ] Add Mon 8am-6pm (change to 45h total) → Invalid (weekday limit)
- [ ] Message correctly shows weekday vs weekend hours

**PR Title**: `fix: Correct schedule validation to exclude weekend hours from 35h limit (ISSUE_006)`

---

#### Senior Dev: Finish ISSUE_009 (Testing)
**Time**: 4 hours

6. **Create Research Test UI** (temporary for testing):
```typescript
// In components/research/ResearchPanel.tsx
<div className="debug-research" style={{ background: '#fee', padding: '10px' }}>
  <h3>🧪 Test Research System</h3>
  <button onClick={() => startResearch('agriculture_1')}>
    Start Agriculture I (30s)
  </button>
  <button onClick={() => {
    // Fast complete for testing
    const activeResearch = useResearchStore.getState().activeResearch;
    if (activeResearch) {
      useResearchStore.getState().completeResearch(activeResearch.techId);
    }
  }}>
    ⚡ Complete Now (Testing)
  </button>
</div>
```

7. **Final Integration Testing**:
- [ ] Start agriculture_1 research
- [ ] Complete it (use fast-complete button)
- [ ] Create wheat farm
- [ ] Assign villager
- [ ] Check console for "+10% research bonus" log
- [ ] Verify production increased
- [ ] Test building unlock research
- [ ] Test feature unlock research

**PR Title**: `fix: Apply research effects to gameplay (ISSUE_009)`

---

### Day 5 (Friday) - Integration & Testing

#### All Developers: Integration Testing
**Time**: Full day

**Test Scenarios**:

1. **Transformation Buildings** (ISSUE_008):
   - [ ] Bakery consumes wheat correctly
   - [ ] Sawmill consumes wood correctly
   - [ ] Production stops when inputs run out
   - [ ] Debug mode bypass works

2. **Research System** (ISSUE_009):
   - [ ] Production bonuses apply
   - [ ] Buildings unlock correctly
   - [ ] Notifications appear
   - [ ] Multiple bonuses stack

3. **Schedule Validation** (ISSUE_006):
   - [ ] Weekday/weekend hours separated
   - [ ] Error messages clear
   - [ ] Edge cases handled

4. **Debug Mode** (ISSUE_007):
   - [ ] Panel opens with Ctrl+Shift+D
   - [ ] All toggles work
   - [ ] Only shows in development
   - [ ] Settings persist during session

**Bug Fixes**:
- Fix any issues found during testing
- Update documentation
- Prepare for Sprint 1 demo

---

## ✅ Sprint 1 Success Criteria

- [ ] All 4 issues have merged PRs
- [ ] No TypeScript errors (`npm run build` passes)
- [ ] All acceptance criteria met
- [ ] No new bugs introduced
- [ ] Code reviewed and approved
- [ ] Ready for Sprint 2

---

## 📊 Sprint 1 Metrics

- **Issues Resolved**: 4
- **Lines Changed**: ~800-1000
- **Files Modified**: ~15
- **New Files Created**: ~5
- **Test Coverage**: Manual (automated tests in Sprint 3)

---

## 🚀 Next Steps

After Sprint 1 completion:
1. Sprint 1 demo/review
2. Project owner completes Firebase setup
3. Begin Sprint 2 (ISSUE_001, ISSUE_005, ISSUE_002)
