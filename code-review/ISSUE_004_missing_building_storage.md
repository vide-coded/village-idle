# Issue 004: Missing Building Storage System (FEATURE_003)

## 🚨 Severity: MEDIUM

## 📋 Feature Reference
**FEATURE_003_Building_System** - Storage Management

## 🔍 Issue Description

The Building type definition includes a `storage` property, but it's completely unused in the implementation:

```typescript
// In types/building.ts
export interface Building {
    // ... other fields
    storage?: {
        resource: string;
        current: number;
        capacity: number;
    };
    // ...
}
```

However:
1. **No buildings actually use this field** - When buildings are created in `buildBuilding`, storage is never initialized
2. **Production ignores storage** - The `canProduce` check in `productionUtils.ts` checks storage but it's always undefined
3. **Storage buildings don't work as intended** - Warehouses and Silos have `storageCapacity` in config but it only affects global limits, not per-building storage

### According to FEATURE_003 Spec:

> Buildings should have individual storage for produced resources. When storage is full, production stops (RG-002).

**Current Behavior**: Production adds directly to global inventory, bypassing building storage entirely.

## 📍 Affected Files

- `/src/types/building.ts` - Storage interface defined but unused
- `/src/store/buildingStore.ts` - Never initializes or updates building.storage
- `/src/utils/productionUtils.ts` - Checks storage but it's always undefined
- `/src/config/buildings.ts` - Production buildings have rates but no storage definition

## 🎯 Expected Implementation

### 1. Define Storage in Building Config

```typescript
// In config/buildings.ts
wheat_farm: {
    // ... existing fields
    levels: {
        1: {
            cost: [{ resource: 'wood', amount: 10 }],
            productionRate: 360,
            productionStorage: 100, // ⭐ NEW: Max resources building can store
            buildTime: 5,
        },
        // ...
    },
}
```

### 2. Initialize Storage When Building is Created

```typescript
// In buildingStore.ts - buildBuilding action
const newBuilding: Building = {
    id: uuidv4(),
    type,
    level: 1,
    position: { x, y },
    chunkId,
    status: buildTime > 0 ? 'building' : 'active',
    constructedAt: now,
    buildCompletesAt: buildTime > 0 ? now + buildTime : undefined,
    assignedVillagerId: null,
    currentEfficiency: 1.0,
    lastProductionTick: now,
    
    // ⭐ INITIALIZE STORAGE FOR PRODUCTION BUILDINGS
    storage: definition.levels[1].productionStorage ? {
        resource: getProducedResource(type), // Get from productionUtils
        current: 0,
        capacity: definition.levels[1].productionStorage,
    } : undefined,
};
```

### 3. Modify Production to Fill Building Storage

```typescript
// In buildingStore.ts - processProduction
if (canProduce(building, villager, currentActivity)) {
    const resourceType = getProducedResource(building);
    const efficiency = calculateEfficiency(villager, building, resourceType || undefined);
    const deltaTime = now - building.lastProductionTick;
    const production = calculateProduction(building, efficiency, deltaTime);

    if (production > 0 && resourceType) {
        // ⭐ NEW: Add to building storage first
        if (building.storage) {
            const spaceAvailable = building.storage.capacity - building.storage.current;
            const amountToStore = Math.min(production, spaceAvailable);
            
            updates[id] = {
                ...updates[id],
                storage: {
                    ...building.storage,
                    current: building.storage.current + amountToStore,
                },
            };
            
            // Overflow goes to waste (or auto-collect to global inventory)
            if (production > amountToStore) {
                console.log(`⚠️ ${building.type} storage full! Lost ${production - amountToStore} ${resourceType}`);
            }
        } else {
            // No storage = add directly to global inventory (current behavior)
            resourceStore.addResource(resourceType as ResourceType, production);
        }
        
        // Award XP
        const xp = calculateProductionXP(production);
        if (xp > 0) {
            villagerStore.addXP(building.assignedVillagerId, xp);
        }
    }
    
    // Update efficiency and tick time
    updates[id] = {
        ...updates[id],
        currentEfficiency: efficiency,
        lastProductionTick: now,
    };
}
```

### 4. Add Manual Collection Action

```typescript
// In buildingStore.ts
collectStoredResources: (buildingId: string) => {
    const building = get().buildings[buildingId];
    if (!building?.storage || building.storage.current === 0) {
        return { success: false, error: 'Nothing to collect' };
    }
    
    const resourceStore = useResourceStore.getState();
    const amountToCollect = building.storage.current;
    const resourceType = building.storage.resource as ResourceType;
    
    // Try to add to global inventory
    const spaceAvailable = resourceStore.limits[resourceType] - resourceStore.inventory[resourceType];
    const collected = Math.min(amountToCollect, spaceAvailable);
    
    resourceStore.addResource(resourceType, collected);
    
    set((state) => ({
        buildings: {
            ...state.buildings,
            [buildingId]: {
                ...building,
                storage: {
                    ...building.storage!,
                    current: building.storage!.current - collected,
                },
            },
        },
    }));
    
    return { 
        success: true, 
        collected,
        remaining: amountToCollect - collected,
    };
},
```

## 💡 Design Decision Required

### Option A: Auto-Collect (Simplified)
Production fills building storage → Auto-transfers to global inventory when player clicks building or on a timer.

**Pros**: Simpler, less micro-management
**Cons**: Less strategic depth

### Option B: Manual Collection (More Engaging)
Production fills building storage → Player must manually collect → Adds gameplay loop.

**Pros**: More engaging, adds strategy (when to collect vs build more storage)
**Cons**: More UI work, could feel tedious

### Option C: Hybrid (Recommended)
- Auto-collect happens every X minutes OR when storage is 80% full
- Player can also manually collect anytime for immediate resources
- Visual indicator (building glows/pulses) when storage is ready to collect

## 🧪 Acceptance Criteria

Per FEATURE_003:
```gherkin
GIVEN un bâtiment de production avec stockage
WHEN la production remplit le stockage à 100%
THEN la production s'arrête jusqu'à ce que le stockage soit vidé
AND un indicateur visuel montre que le stockage est plein
```

**Current Status**: ❌ FAILING - Storage system not implemented

## 📊 Impact Assessment

**Blocking**: No - Game works with direct-to-inventory production
**Workaround**: Current direct inventory system works for MVP
**User Impact**: Low - But missing a potential gameplay mechanic
**Gameplay Depth**: Medium - Adds collection loop and storage management strategy

## 🔗 Related Issues
- ISSUE_005 (Building info panel doesn't show storage status)
- ISSUE_007 (Production rate balance issues)
