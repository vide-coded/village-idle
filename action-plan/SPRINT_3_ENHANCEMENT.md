# 🎨 Sprint 3: Enhancement & Polish (Week 3)

**Duration**: 5 days  
**Goal**: Feature-complete MVP ready for playtesting  
**Team Size**: 2-3 developers (mix of levels)

---

## 📋 Sprint Overview

| Issue | Priority | Effort | Assignee | Impact |
|-------|----------|--------|----------|--------|
| [ISSUE_004](../code-review/ISSUE_004_missing_building_storage.md) | 🟢 Medium | 2d | Mid | Gameplay depth |
| [ISSUE_010](../code-review/ISSUE_010_weak_typescript_types.md) | 🟢 Medium | 2d | Mid/Senior | Code quality |
| [ISSUE_011](../code-review/ISSUE_011_no_home_assignment_logic.md) | 🟢 Medium | 1d | Junior | Feature complete |
| [ISSUE_003](../code-review/ISSUE_003_grid_chunk_initialization_bug.md) | 🟢 Low | 2h | Junior | Edge case fix |

**Total Effort**: ~5 days  
**Parallel Work**: Yes (all issues independent)

---

## 📅 Day-by-Day Plan

### Day 1-2 (Monday-Tuesday)

#### Mid Dev: ISSUE_004 (Building Storage System)
**Time**: 2 days  
**Branch**: `feat/issue-004-building-storage`

**Day 1 Tasks** (8 hours):

1. **Update Building Type** (`src/types/building.ts`):
```typescript
export interface Building {
  // ... existing fields ...
  storage: {
    capacity: number;
    current: Record<ResourceType, number>;
    autoCollect: boolean; // UI setting per building
  } | null; // null for buildings without storage
}
```

2. **Update Building Store** (`src/store/buildingStore.ts`):
```typescript
// Add storage initialization
placeBuilding: (type: string, level: number, x: number, y: number) => {
  const definition = getBuildingDefinition(type);
  const levelStats = definition.levels[level];
  
  const building: Building = {
    // ... existing initialization ...
    storage: levelStats.storageCapacity ? {
      capacity: levelStats.storageCapacity,
      current: {},
      autoCollect: true, // Default: auto-collect
    } : null,
  };
  
  // ... rest of logic
},

// Add storage actions
addToStorage: (buildingId: string, resource: ResourceType, amount: number) => {
  set(state => {
    const building = state.buildings[buildingId];
    if (!building || !building.storage) return state;
    
    const current = building.storage.current[resource] || 0;
    const newAmount = Math.min(current + amount, building.storage.capacity);
    
    return {
      buildings: {
        ...state.buildings,
        [buildingId]: {
          ...building,
          storage: {
            ...building.storage,
            current: {
              ...building.storage.current,
              [resource]: newAmount,
            },
          },
        },
      },
    };
  });
},

collectFromStorage: (buildingId: string) => {
  const building = get().buildings[buildingId];
  if (!building || !building.storage) return;
  
  const resourceStore = useResourceStore.getState();
  
  // Transfer all resources from building storage to global
  Object.entries(building.storage.current).forEach(([resource, amount]) => {
    if (amount > 0) {
      resourceStore.addResource(resource as ResourceType, amount);
    }
  });
  
  // Clear building storage
  set(state => ({
    buildings: {
      ...state.buildings,
      [buildingId]: {
        ...building,
        storage: {
          ...building.storage,
          current: {},
        },
      },
    },
  }));
},

toggleAutoCollect: (buildingId: string) => {
  set(state => {
    const building = state.buildings[buildingId];
    if (!building || !building.storage) return state;
    
    return {
      buildings: {
        ...state.buildings,
        [buildingId]: {
          ...building,
          storage: {
            ...building.storage,
            autoCollect: !building.storage.autoCollect,
          },
        },
      },
    };
  });
},
```

3. **Update Production Logic** (`src/store/buildingStore.ts`):
```typescript
// In processProduction:
if (canProduce(building, villager, currentActivity)) {
  const resourceType = getProducedResource(building);
  
  if (resourceType) {
    // ... calculate production ...
    
    if (actualProduction > 0) {
      // ⭐ NEW: Check if building has storage
      if (building.storage) {
        // Add to building storage instead of global
        const currentStored = building.storage.current[resourceType as ResourceType] || 0;
        const spaceLeft = building.storage.capacity - currentStored;
        
        if (spaceLeft > 0) {
          const toStore = Math.min(actualProduction, spaceLeft);
          
          updates[id] = {
            ...updates[id],
            storage: {
              ...building.storage,
              current: {
                ...building.storage.current,
                [resourceType]: currentStored + toStore,
              },
            },
          };
          
          console.log(`  📦 Stored ${toStore.toFixed(2)} ${resourceType} in building`);
          
          // If auto-collect is on and storage is full, collect
          if (building.storage.autoCollect && currentStored + toStore >= building.storage.capacity) {
            // Will be collected by auto-collect system
          }
        } else {
          console.log(`  ⚠️ Building storage full (${building.storage.capacity})`);
        }
      } else {
        // No storage, add to global inventory (existing behavior)
        resourceStore.addResource(resourceType as ResourceType, actualProduction);
        console.log(`  ✅ Produced ${actualProduction.toFixed(2)} ${resourceType}`);
      }
      
      // ... XP and efficiency update ...
    }
  }
}
```

**End of Day 1**: Core storage logic implemented

**Day 2 Tasks** (8 hours):

4. **Add Auto-Collect System** (`src/hooks/useAutoCollect.ts` - new file):
```typescript
import { useEffect } from 'react';
import { useBuildingStore } from '../store/buildingStore';
import { useResourceStore } from '../store/resourceStore';

/**
 * Auto-collect from buildings with full storage
 */
export function useAutoCollect(intervalMs: number = 5000) {
  useEffect(() => {
    const interval = setInterval(() => {
      const buildings = useBuildingStore.getState().buildings;
      const collectFromStorage = useBuildingStore.getState().collectFromStorage;
      
      Object.entries(buildings).forEach(([id, building]) => {
        if (!building.storage || !building.storage.autoCollect) return;
        
        // Check if storage is >= 90% full
        const totalStored = Object.values(building.storage.current).reduce((a, b) => a + b, 0);
        const fillPercentage = totalStored / building.storage.capacity;
        
        if (fillPercentage >= 0.9) {
          console.log(`🔄 Auto-collecting from building ${id} (${(fillPercentage * 100).toFixed(0)}% full)`);
          collectFromStorage(id);
        }
      });
    }, intervalMs);
    
    return () => clearInterval(interval);
  }, [intervalMs]);
}
```

5. **Create Storage UI Components** (`src/components/building/StorageIndicator.tsx`):
```typescript
import type { Building } from '../../types/building';
import { RESOURCES } from '../../config/resources';

interface Props {
  building: Building;
  onCollect: () => void;
  onToggleAutoCollect: () => void;
}

export function StorageIndicator({ building, onCollect, onToggleAutoCollect }: Props) {
  if (!building.storage) return null;
  
  const totalStored = Object.values(building.storage.current).reduce((a, b) => a + b, 0);
  const fillPercentage = (totalStored / building.storage.capacity) * 100;
  
  return (
    <div className="storage-indicator">
      <div className="storage-header">
        <h4>📦 Storage</h4>
        <span className={`fill-percentage ${fillPercentage >= 90 ? 'warning' : ''}`}>
          {fillPercentage.toFixed(0)}% Full
        </span>
      </div>
      
      <div className="storage-bar">
        <div 
          className="storage-fill" 
          style={{ width: `${fillPercentage}%` }}
        />
      </div>
      
      <div className="storage-contents">
        {Object.entries(building.storage.current).map(([resource, amount]) => (
          amount > 0 && (
            <div key={resource} className="resource-item">
              <span>{RESOURCES[resource as ResourceType].emoji}</span>
              <span>{amount.toFixed(0)}</span>
            </div>
          )
        ))}
        {totalStored === 0 && (
          <div className="text-gray-500 text-sm">Empty</div>
        )}
      </div>
      
      <div className="storage-actions">
        <button 
          onClick={onCollect}
          disabled={totalStored === 0}
          className="btn-primary"
        >
          Collect All
        </button>
        
        <label className="auto-collect-toggle">
          <input 
            type="checkbox"
            checked={building.storage.autoCollect}
            onChange={onToggleAutoCollect}
          />
          Auto-collect at 90%
        </label>
      </div>
    </div>
  );
}
```

6. **Integrate into Building Info Panel**:
```typescript
// In BuildingInfoPanel.tsx
import { StorageIndicator } from './StorageIndicator';

<BuildingInfoPanel building={building}>
  {/* Existing info */}
  
  {building.storage && (
    <StorageIndicator 
      building={building}
      onCollect={() => buildingStore.collectFromStorage(building.id)}
      onToggleAutoCollect={() => buildingStore.toggleAutoCollect(building.id)}
    />
  )}
</BuildingInfoPanel>
```

**End of Day 2**: Storage system complete with UI

**Testing**:
- [ ] Buildings with storage accumulate resources
- [ ] Storage fills up to capacity
- [ ] Manual collect works
- [ ] Auto-collect triggers at 90%
- [ ] Toggle auto-collect works
- [ ] UI shows current storage status

**PR Title**: `feat: Implement building storage system (ISSUE_004)`

---

### Day 1-2 (Monday-Tuesday, Parallel)

#### Mid/Senior Dev: ISSUE_010 (TypeScript Types)
**Time**: 2 days  
**Branch**: `refactor/issue-010-strengthen-types`

**Day 1 Tasks** (8 hours):

1. **Audit Type Issues**:
```bash
# Enable strict mode temporarily to see errors
# In tsconfig.json:
"strict": true,
"noImplicitAny": true,
"strictNullChecks": true

# Run build to see all type errors:
npm run build 2>&1 | tee type-errors.log
```

2. **Fix Resource Type Strings**:

Find all instances:
```typescript
// ❌ Before:
resource: string

// ✅ After:
resource: ResourceType
```

Update:
- `src/types/building.ts`
- `src/types/research.ts`
- `src/utils/productionUtils.ts`
- Any component props

3. **Fix Activity Type Strings**:
```typescript
// Create enum in src/types/villager.ts
export enum Activity {
  WORKING = 'working',
  RESTING = 'resting',
  LEISURE = 'leisure',
  SLEEPING = 'sleeping',
  EATING = 'eating',
}

// Update Villager interface:
export interface Villager {
  // ... existing fields ...
  currentActivity: Activity | null; // Was: string | null
}
```

4. **Add Proper Return Types**:
```typescript
// ❌ Before:
export function calculateProduction(building, efficiency, deltaTime) {
  // ...
}

// ✅ After:
export function calculateProduction(
  building: Building,
  efficiency: number,
  deltaTime: number
): number {
  // ...
}
```

**End of Day 1**: Core type fixes applied

**Day 2 Tasks** (8 hours):

5. **Fix Store Types**:
```typescript
// Ensure all store actions have proper signatures
interface BuildingStore {
  buildings: Record<string, Building>;
  processProduction: () => void; // Not: () => any
  placeBuilding: (type: string, level: number, x: number, y: number) => boolean;
  removeBuilding: (id: string) => void;
  // ... etc.
}
```

6. **Add Utility Function Types**:
```typescript
// In src/utils/scheduleUtils.ts
export function validateScheduleCompliance(
  schedule: Schedule,
  weekendWork: boolean
): {
  valid: boolean;
  message: string;
  weeklyHours: number;
  weekdayHours: number;
  weekendHours: number;
} {
  // Implementation
}
```

7. **Fix Component Prop Types**:
```typescript
// Ensure all components have proper interfaces
interface BuildingInfoPanelProps {
  building: Building;
  onClose: () => void;
}

export function BuildingInfoPanel({ building, onClose }: BuildingInfoPanelProps) {
  // ...
}
```

8. **Enable Strict Mode**:
```typescript
// In tsconfig.json (if not already)
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictPropertyInitialization": true,
  }
}
```

9. **Fix All Remaining Errors**:
```bash
npm run build
# Should complete with 0 errors
```

**Testing**:
- [ ] `npm run build` completes successfully
- [ ] No TypeScript errors
- [ ] Autocomplete works better in VSCode
- [ ] Type checking catches bugs

**PR Title**: `refactor: Strengthen TypeScript types throughout codebase (ISSUE_010)`

---

### Day 3 (Wednesday)

#### Junior Dev: ISSUE_011 (Home Assignment)
**Time**: 1 day  
**Branch**: `feat/issue-011-home-assignment`

**Full Day Tasks** (8 hours):

1. **Update Villager Store** (`src/store/villagerStore.ts`):
```typescript
// Add home assignment action
assignHome: (villagerId: string, buildingId: string) => {
  const building = useBuildingStore.getState().buildings[buildingId];
  
  if (!building) {
    console.error('Building not found');
    return false;
  }
  
  const definition = getBuildingDefinition(building.type);
  const levelStats = definition.levels[building.level];
  
  if (!levelStats.residentCapacity) {
    console.error('Building has no resident capacity');
    return false;
  }
  
  // Check if building is full
  const currentResidents = Object.values(get().villagers).filter(
    v => v.homeId === buildingId
  ).length;
  
  if (currentResidents >= levelStats.residentCapacity) {
    console.error('Building is full');
    return false;
  }
  
  // Unassign from previous home if any
  const villager = get().villagers[villagerId];
  if (villager.homeId) {
    // Could add logic to track this
  }
  
  // Assign to new home
  set(state => ({
    villagers: {
      ...state.villagers,
      [villagerId]: {
        ...state.villagers[villagerId],
        homeId: buildingId,
      },
    },
  }));
  
  console.log(`✅ Villager ${villagerId} assigned to home ${buildingId}`);
  return true;
},

unassignHome: (villagerId: string) => {
  set(state => ({
    villagers: {
      ...state.villagers,
      [villagerId]: {
        ...state.villagers[villagerId],
        homeId: null,
      },
    },
  }));
},

// Get residents of a building
getResidents: (buildingId: string): Villager[] => {
  return Object.values(get().villagers).filter(v => v.homeId === buildingId);
},
```

2. **Add Auto-Assignment Logic**:
```typescript
// In villagerStore.ts
autoAssignHomes: () => {
  const settings = useGameStore.getState().settings;
  if (!settings.autoAssignVillagers) return;
  
  const buildingStore = useBuildingStore.getState();
  const houses = Object.values(buildingStore.buildings).filter(b => {
    const def = getBuildingDefinition(b.type);
    return def.category === 'housing';
  });
  
  const homelessVillagers = Object.values(get().villagers).filter(v => !v.homeId);
  
  for (const villager of homelessVillagers) {
    // Find a house with available space
    for (const house of houses) {
      const definition = getBuildingDefinition(house.type);
      const levelStats = definition.levels[house.level];
      const currentResidents = get().getResidents(house.id).length;
      
      if (currentResidents < (levelStats.residentCapacity || 0)) {
        get().assignHome(villager.id, house.id);
        console.log(`🏠 Auto-assigned ${villager.name} to ${house.type}`);
        break;
      }
    }
  }
},
```

3. **Create Home Assignment UI** (`src/components/villager/HomeAssignmentPanel.tsx`):
```typescript
import { useVillagerStore } from '../../store/villagerStore';
import { useBuildingStore } from '../../store/buildingStore';
import { getBuildingDefinition } from '../../config/buildings';

interface Props {
  villager: Villager;
}

export function HomeAssignmentPanel({ villager }: Props) {
  const assignHome = useVillagerStore(state => state.assignHome);
  const unassignHome = useVillagerStore(state => state.unassignHome);
  const getResidents = useVillagerStore(state => state.getResidents);
  const buildings = useBuildingStore(state => state.buildings);
  
  // Get available houses
  const houses = Object.values(buildings).filter(b => {
    const def = getBuildingDefinition(b.type);
    return def.category === 'housing';
  });
  
  return (
    <div className="home-assignment">
      <h4>🏠 Housing</h4>
      
      {villager.homeId ? (
        <div>
          <p>Currently living in: {villager.homeId}</p>
          <button onClick={() => unassignHome(villager.id)}>
            Unassign Home
          </button>
        </div>
      ) : (
        <div>
          <p className="text-yellow-500">⚠️ Homeless</p>
          
          <div className="house-list">
            {houses.map(house => {
              const definition = getBuildingDefinition(house.type);
              const levelStats = definition.levels[house.level];
              const residents = getResidents(house.id);
              const capacity = levelStats.residentCapacity || 0;
              const isFull = residents.length >= capacity;
              
              return (
                <div key={house.id} className="house-option">
                  <span>{definition.emoji} {definition.name}</span>
                  <span>
                    {residents.length}/{capacity}
                  </span>
                  <button 
                    onClick={() => assignHome(villager.id, house.id)}
                    disabled={isFull}
                  >
                    {isFull ? 'Full' : 'Assign'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
```

4. **Add to Villager Info Panel**:
```typescript
// In VillagerInfoPanel.tsx
import { HomeAssignmentPanel } from './HomeAssignmentPanel';

<VillagerInfoPanel villager={villager}>
  {/* Existing info */}
  
  <HomeAssignmentPanel villager={villager} />
</VillagerInfoPanel>
```

5. **Add Building Resident Display**:
```typescript
// In BuildingInfoPanel.tsx for housing buildings
{definition.category === 'housing' && (
  <div className="residents-section">
    <h4>👥 Residents</h4>
    <div className="resident-list">
      {getResidents(building.id).map(resident => (
        <div key={resident.id} className="resident-item">
          <span>{resident.name}</span>
          <button onClick={() => unassignHome(resident.id)}>
            Evict
          </button>
        </div>
      ))}
      {getResidents(building.id).length === 0 && (
        <p className="text-gray-500">No residents</p>
      )}
    </div>
  </div>
)}
```

**Testing**:
- [ ] Can assign villager to house
- [ ] Can unassign villager
- [ ] Can't assign to full house
- [ ] Auto-assign works when enabled
- [ ] Building shows residents
- [ ] Villager shows current home

**PR Title**: `feat: Implement home assignment logic (ISSUE_011)`

---

#### Junior Dev: ISSUE_003 (Grid Bug) - Afternoon
**Time**: 2 hours  
**Branch**: `fix/issue-003-grid-chunk-atomic`

**Quick Fix**:

1. **Fix Grid Store** (`src/store/gridStore.ts`):
```typescript
// Find unlockChunk method:
unlockChunk: (chunkX: number, chunkY: number) => {
  const chunkKey = `${chunkX},${chunkY}`;
  
  // ❌ BEFORE (multiple set() calls):
  set(state => ({
    unlockedChunks: [...state.unlockedChunks, chunkKey]
  }));
  // ... initialize cells ...
  set(state => ({
    grid: { ...state.grid, [cellKey]: { type: 'grass' } }
  }));
  
  // ✅ AFTER (atomic update):
  set(state => {
    const newCells: Record<string, Cell> = {};
    
    // Generate all cells for this chunk
    for (let x = chunkX * CHUNK_SIZE; x < (chunkX + 1) * CHUNK_SIZE; x++) {
      for (let y = chunkY * CHUNK_SIZE; y < (chunkY + 1) * CHUNK_SIZE; y++) {
        const cellKey = `${x},${y}`;
        newCells[cellKey] = {
          x,
          y,
          type: 'grass',
          buildingId: null,
        };
      }
    }
    
    return {
      unlockedChunks: [...state.unlockedChunks, chunkKey],
      grid: {
        ...state.grid,
        ...newCells,
      },
    };
  });
},
```

**Testing**:
- [ ] Unlock multiple chunks rapidly
- [ ] No missing cells
- [ ] No race conditions
- [ ] Grid renders correctly

**PR Title**: `fix: Make grid chunk initialization atomic (ISSUE_003)`

---

### Days 4-5 (Thursday-Friday)

#### All Developers: Final Testing & Polish

**Integration Testing**:

1. **Full Game Flow**:
   - [ ] Start new game
   - [ ] Build production buildings
   - [ ] Recruit villagers
   - [ ] Assign to jobs and homes
   - [ ] Complete research
   - [ ] Collect from building storage
   - [ ] Save and reload
   - [ ] All features work together

2. **Performance Testing**:
   - [ ] 50+ buildings
   - [ ] 20+ villagers
   - [ ] Large grid (multiple chunks)
   - [ ] Game runs smoothly (60fps)
   - [ ] No memory leaks

3. **Edge Cases**:
   - [ ] Full storage
   - [ ] Zero resources
   - [ ] All villagers homeless
   - [ ] All buildings full
   - [ ] Research tree completion

**Polish Tasks**:
- [ ] Add loading states
- [ ] Improve animations
- [ ] Add sound effects (if time)
- [ ] Update README with new features
- [ ] Create user guide
- [ ] Fix any discovered bugs

---

## ✅ Sprint 3 Success Criteria

- [ ] All 4 issues resolved
- [ ] TypeScript strict mode enabled
- [ ] No build errors
- [ ] All features tested
- [ ] Performance acceptable
- [ ] Ready for MVP launch
- [ ] Documentation updated

---

## 🚀 After Sprint 3

### MVP Ready! Next Steps:
1. Deploy to staging
2. Internal playtesting
3. Bug fixes from playtesting
4. Deploy to production
5. Monitor user feedback
6. Plan Sprint 4 (new features)

### Future Enhancements (Post-MVP):
- FEATURE_009: Advanced UI
- FEATURE_010: Events & Seasons
- FEATURE_011: Social & Trade
- Automated testing
- Performance optimizations
- Mobile responsiveness
