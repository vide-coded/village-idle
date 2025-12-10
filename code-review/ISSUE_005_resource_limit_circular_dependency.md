# Issue 005: Resource Limit Calculation Circular Dependency (FEATURE_004)

## 🚨 Severity: HIGH

## 📋 Feature Reference
**FEATURE_004_Resource_System** - RG-003: Limit Calculation

## 🔍 Issue Description

The `resourceStore.ts` has a dangerous circular dependency issue in the `recalculateLimits` function:

```typescript
// In resourceStore.ts (lines ~58-77)
recalculateLimits: () => {
    // Dynamic import to avoid circular dependency
    import('./buildingStore').then(({ useBuildingStore }) => {
        const buildingStore = useBuildingStore.getState();
        const newLimits = { ...INITIAL_LIMITS };

        // Add capacity from storage buildings
        for (const building of Object.values(buildingStore.buildings) as Building[]) {
            const definition = getBuildingDefinition(building.type);
            if (definition.category === 'storage') {
                const levelStats = definition.levels[building.level];
                if (levelStats.storageCapacity) {
                    // Apply storage capacity to all resources
                    for (const resourceType of Object.keys(newLimits) as ResourceType[]) {
                        newLimits[resourceType] += levelStats.storageCapacity;
                    }
                }
            }
        }

        set({ limits: newLimits });
    });
},
```

### Problems:

1. **Asynchronous Limit Updates**: Using dynamic `import()` makes this async, meaning:
   - Limits may not update immediately when a building is constructed/destroyed
   - Race conditions possible if multiple buildings are built rapidly
   - No way to await or ensure the update completed

2. **Circular Dependency Hack**: The comment admits this is a workaround for circular imports
   - `buildingStore` imports `resourceStore` (for resource checks)
   - `resourceStore` imports `buildingStore` (for capacity calculation)
   - This is a code smell indicating improper separation of concerns

3. **Called Multiple Times**: `recalculateLimits()` is called in:
   - `buildBuilding` (buildingStore.ts line ~135)
   - `upgradeBuilding` (buildingStore.ts line ~166)
   - `destroyBuilding` (buildingStore.ts line ~195)
   
   Each call triggers an async import and full recalculation.

4. **Incorrect Storage Logic**: 
   - Adds storage capacity to **ALL** resource types
   - Per spec, Warehouse should store general resources, Silo should store only wheat/bread
   - Currently, building 1 Silo adds 800 capacity to wood, stone, water, etc.

## 📍 Affected Files

- `/src/store/resourceStore.ts` - `recalculateLimits` function (lines ~58-77)
- `/src/store/buildingStore.ts` - Calls `recalculateLimits` (lines ~135, ~166, ~195)

## 🎯 Expected Implementation

### Solution 1: Computed Property Pattern (Recommended)

Instead of storing limits in state, **compute them dynamically** when needed:

```typescript
// In resourceStore.ts
export const useResourceStore = create<ResourceState>()(
    devtools(
        persist(
            (set, get) => ({
                inventory: { ...INITIAL_INVENTORY, wood: 100, stone: 20, water: 50 },
                
                // ⭐ REMOVE limits from state
                // limits: { ...INITIAL_LIMITS }, // DELETE THIS
                
                // ⭐ ADD computed limits getter
                getLimits: () => {
                    const limits = { ...INITIAL_LIMITS };
                    
                    // Import synchronously (buildingStore must be available)
                    const { useBuildingStore } = require('./buildingStore');
                    const buildings = useBuildingStore.getState().buildings;
                    
                    // Calculate storage bonuses
                    for (const building of Object.values(buildings) as Building[]) {
                        const definition = getBuildingDefinition(building.type);
                        if (definition.category === 'storage') {
                            const capacity = definition.levels[building.level].storageCapacity;
                            if (capacity) {
                                // Apply to appropriate resources based on building type
                                if (building.type === 'warehouse') {
                                    // General storage: all resources
                                    for (const res of Object.keys(limits) as ResourceType[]) {
                                        limits[res] += capacity;
                                    }
                                } else if (building.type === 'silo') {
                                    // Specialized: only wheat and bread
                                    limits.wheat += capacity;
                                    limits.bread += capacity;
                                }
                            }
                        }
                    }
                    
                    return limits;
                },
                
                getLimit: (type: ResourceType) => {
                    return get().getLimits()[type];
                },

                addResource: (type, amount) => {
                    set((state) => {
                        const current = state.inventory[type];
                        const limit = state.getLimits()[type]; // ⭐ Compute dynamically
                        const newValue = Math.min(current + amount, limit);
                        return {
                            inventory: { ...state.inventory, [type]: newValue },
                        };
                    });
                },

                removeResource: (type, amount) => {
                    const state = get();
                    if (state.inventory[type] >= amount) {
                        set((state) => ({
                            inventory: { ...state.inventory, [type]: state.inventory[type] - amount },
                        }));
                        return true;
                    }
                    return false;
                },

                hasEnough: (type, amount) => {
                    return get().inventory[type] >= amount;
                },
                
                // ⭐ REMOVE recalculateLimits entirely
            }),
            {
                name: 'village-idle-resources',
            }
        )
    )
);
```

### Solution 2: Event-Based Update (Alternative)

If you must store limits in state, use a proper event system:

```typescript
// Create a simple event emitter
// In utils/eventBus.ts
type EventCallback = () => void;
const listeners: Record<string, EventCallback[]> = {};

export const eventBus = {
    on: (event: string, callback: EventCallback) => {
        if (!listeners[event]) listeners[event] = [];
        listeners[event].push(callback);
    },
    emit: (event: string) => {
        listeners[event]?.forEach(cb => cb());
    },
};

// In buildingStore.ts
import { eventBus } from '../utils/eventBus';

// After building operations:
eventBus.emit('buildings-changed');

// In resourceStore.ts
import { eventBus } from '../utils/eventBus';

// In store creation:
eventBus.on('buildings-changed', () => {
    useResourceStore.getState().recalculateLimits();
});

// Make recalculateLimits synchronous:
recalculateLimits: () => {
    const { useBuildingStore } = require('./buildingStore');
    // ... rest of logic (synchronous)
    set({ limits: newLimits });
},
```

### Solution 3: Inversion of Control

Move the limit calculation logic OUT of resourceStore:

```typescript
// In utils/resourceUtils.ts
import type { Building } from '../types/building';
import { getBuildingDefinition } from '../config/buildings';
import { RESOURCES } from '../types/resources';

export function calculateResourceLimits(buildings: Record<string, Building>): Record<ResourceType, number> {
    const limits: Record<ResourceType, number> = {};
    
    // Initialize with base limits
    for (const [key, resource] of Object.entries(RESOURCES)) {
        limits[key as ResourceType] = resource.baseLimit;
    }
    
    // Add storage bonuses
    for (const building of Object.values(buildings)) {
        const definition = getBuildingDefinition(building.type);
        if (definition.category === 'storage') {
            const capacity = definition.levels[building.level].storageCapacity;
            if (capacity) {
                if (building.type === 'warehouse') {
                    for (const res of Object.keys(limits) as ResourceType[]) {
                        limits[res] += capacity;
                    }
                } else if (building.type === 'silo') {
                    limits.wheat += capacity;
                    limits.bread += capacity;
                }
            }
        }
    }
    
    return limits;
}

// Then in UI components:
const buildings = useBuildingStore(state => state.buildings);
const limits = calculateResourceLimits(buildings);
```

## 💡 Recommendation

**Use Solution 1 (Computed Property)** because:
- ✅ No circular dependency
- ✅ Always up-to-date (no need to manually trigger updates)
- ✅ Simpler code (remove `recalculateLimits` entirely)
- ✅ Synchronous (no race conditions)
- ✅ Single source of truth (building state drives limits)

## 🧪 Test Case to Verify Fix

```typescript
test('storage limits update immediately when building is constructed', () => {
    const { addResource } = useResourceStore.getState();
    const { buildBuilding } = useBuildingStore.getState();
    
    // Add resources
    addResource('wood', 1000);
    addResource('stone', 1000);
    
    // Check initial limit
    const initialLimit = useResourceStore.getState().getLimit('wood');
    expect(initialLimit).toBe(100); // Base limit
    
    // Build warehouse (+500 capacity)
    buildBuilding('warehouse', 1, 1, '0,0');
    
    // Limit should update IMMEDIATELY (not async)
    const newLimit = useResourceStore.getState().getLimit('wood');
    expect(newLimit).toBe(600); // 100 base + 500 warehouse
});
```

## 📊 Impact Assessment

**Blocking**: No - Current system works but is fragile
**Workaround**: None needed, but race conditions possible
**User Impact**: Low - Only affects edge cases (rapid building construction)
**Technical Debt**: High - Circular dependencies are major code smell

## 🔗 Related Issues
- ISSUE_003 (Similar state mutation issues in gridStore)
- ISSUE_004 (Storage system design affects this)
