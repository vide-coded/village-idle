# Issue 010: Missing or Incomplete TypeScript Types (General Code Quality)

## 🚨 Severity: MEDIUM

## 📋 Feature Reference
**FEATURE_001_Core_Architecture** - TypeScript strict mode & type safety

## 🔍 Issue Description

While the codebase generally uses TypeScript well, there are several instances of weak typing or missing type definitions that reduce type safety:

### 1. Loose Typing in Production Utils

```typescript
// In productionUtils.ts
export function getProducedResource(building: Building): string | null {
    const resourceMap: Record<string, string> = { // ⚠️ Should be Record<BuildingType, ResourceType>
        wheat_farm: 'wheat',
        forest: 'wood',
        stone_mine: 'stone',
        well: 'water',
        bakery: 'bread',
        sawmill: 'planks',
    };

    return resourceMap[building.type] || null; // ⚠️ Returns string | null instead of ResourceType | null
}
```

This causes type issues downstream:

```typescript
// In buildingStore.ts
const resourceType = getProducedResource(building); // Type: string | null
// Later:
resourceStore.addResource(resourceType as ResourceType, production); // ⚠️ Requires cast
```

### 2. Activity Type Not Strict Enough

```typescript
// In productionUtils.ts - canProduce
export function canProduce(
    building: Building,
    villager: Villager | null,
    currentActivity: string | null // ⚠️ Should be ActivityType | null
): boolean {
```

### 3. Generic Error Return Types

Many store actions return:
```typescript
{ success: boolean; error?: string }
```

This should be a defined type for consistency:
```typescript
type ActionResult<T = void> = 
    | { success: true; data: T }
    | { success: false; error: string };
```

### 4. Missing Building Effect Types

```typescript
// In types/building.ts
storage?: {
    resource: string; // ⚠️ Should be ResourceType
    current: number;
    capacity: number;
};
```

### 5. Trait Effect Functions Not Type-Safe

```typescript
// In types/villager.ts
export interface VillagerTrait {
    id: string;
    name: string;
    description: string;
    emoji: string;
    effect: (stats: VillagerStats) => Partial<VillagerStats>; // ⚠️ Function not checked at compile time
}
```

The trait effects in `villagerTraits.ts` don't match this signature:

```typescript
// In config/villagerTraits.ts
export const HARDWORKING_TRAIT: VillagerTrait = {
    // ...
    effect: (stats) => {
        // This function is never actually called!
        // Traits are checked by string ID in productionUtils
        return stats;
    }
};
```

### 6. Research Effect Types Too Loose

```typescript
// In types/research.ts
export type TechEffect = 
    | { type: 'unlock_building', buildingId: string } // ⚠️ Should be BuildingType
    | { type: 'production_bonus', resource: string, value: number } // ⚠️ Should be ResourceType
    | { type: 'unlock_feature', feature: string }; // ⚠️ Should be FeatureFlag enum
```

### 7. Config Import Patterns Inconsistent

Some files import from config:
```typescript
import { getBuildingDefinition } from '../config/buildings';
```

Others use type imports:
```typescript
import type { BuildingType } from '../config/buildings';
```

But `BuildingType` is also re-exported from `types/building.ts`, causing confusion about the source of truth.

## 📍 Affected Files

- `/src/utils/productionUtils.ts` - Loose return types
- `/src/types/building.ts` - Storage resource not typed
- `/src/types/villager.ts` - Trait effects not enforced
- `/src/types/research.ts` - Effect types too loose
- `/src/store/*.ts` - Inconsistent return types
- Various files - Inconsistent type imports

## 🎯 Expected Implementation

### Fix 1: Strengthen Production Resource Typing

```typescript
// In utils/productionUtils.ts
export function getProducedResource(building: Building): ResourceType | null {
    const resourceMap: Partial<Record<BuildingType, ResourceType>> = {
        wheat_farm: 'wheat',
        forest: 'wood',
        stone_mine: 'stone',
        well: 'water',
        bakery: 'bread',
        sawmill: 'planks',
    };

    return resourceMap[building.type] || null;
}

// Now no cast needed:
const resourceType = getProducedResource(building);
if (resourceType) {
    resourceStore.addResource(resourceType, production); // ✅ Type-safe
}
```

### Fix 2: Create Standard Result Type

```typescript
// In types/result.ts (new file)
export type Result<T = void> = 
    | { success: true; data: T }
    | { success: false; error: string };

export type SimpleResult = 
    | { success: true }
    | { success: false; error: string };

// Usage in stores:
buildBuilding: (type: BuildingType, x: number, y: number, chunkId: string): SimpleResult => {
    // ...
    if (error) {
        return { success: false, error: 'Not enough resources' };
    }
    return { success: true };
}

recruitVillager: (): Result<string> => { // Returns villager ID
    // ...
    return { success: true, data: newVillager.id };
}
```

### Fix 3: Make Activity Type Strict

```typescript
// In productionUtils.ts
import type { ActivityType } from '../types/schedule';

export function canProduce(
    building: Building,
    villager: Villager | null,
    currentActivity: ActivityType | null // ✅ Strict type
): boolean {
    // ...
}
```

### Fix 4: Fix Building Storage Type

```typescript
// In types/building.ts
import type { ResourceType } from './resources';

export interface Building {
    // ...
    storage?: {
        resource: ResourceType; // ✅ Properly typed
        current: number;
        capacity: number;
    };
    // ...
}
```

### Fix 5: Create Feature Flag Enum

```typescript
// In types/features.ts (new file)
export enum GameFeature {
    PavedRoads = 'paved_roads',
    TradeRoutes = 'trade_routes',
    ReducedFatigue = 'reduced_fatigue',
    AdvancedScheduling = 'advanced_scheduling',
}

// Then in research.ts
export type TechEffect = 
    | { type: 'unlock_building', buildingId: BuildingType }
    | { type: 'production_bonus', resource: ResourceType, value: number }
    | { type: 'unlock_feature', feature: GameFeature };
```

### Fix 6: Remove Unused Trait Effect Functions

Since traits are currently checked by string ID (not function), either:

**Option A**: Remove the unused effect function
```typescript
export interface VillagerTrait {
    id: string;
    name: string;
    description: string;
    emoji: string;
    // Remove: effect: (stats: VillagerStats) => Partial<VillagerStats>;
}
```

**Option B**: Actually use the effect functions
```typescript
// In productionUtils.ts - calculateEfficiency
import { TRAIT_DEFINITIONS } from '../config/villagerTraits';

// Trait modifiers
for (const traitId of villager.traits) {
    const trait = TRAIT_DEFINITIONS[traitId];
    if (trait?.effect) {
        const modifiedStats = trait.effect({ 
            // Pass relevant stats
            // ...
        });
        // Apply modifications to efficiency
    }
}
```

### Fix 7: Consolidate Type Exports

```typescript
// In types/index.ts (create barrel export)
export * from './building';
export * from './grid';
export * from './research';
export * from './resources';
export * from './schedule';
export * from './villager';
export * from './result';
export * from './features';

// Then everywhere:
import { Building, BuildingType, ResourceType, Villager } from '../types';
// Instead of scattered imports
```

### Fix 8: Add Strict Null Checks Helper

```typescript
// In utils/typeGuards.ts (new file)
export function isDefined<T>(value: T | null | undefined): value is T {
    return value !== null && value !== undefined;
}

// Usage:
const buildings = Object.values(buildingStore.buildings).filter(isDefined);
```

## 💡 Recommendation

### Priority 1: Fix Production Resource Types
This has the most immediate impact on type safety throughout the codebase.

### Priority 2: Create Standard Result Type
Improves consistency and error handling patterns.

### Priority 3: Add Feature Flag Enum
Prevents typos in feature flag checks.

### Priority 4: Consolidate Type Exports
Improves developer experience and maintainability.

## 🧪 Type Safety Test

After fixes, this should compile without `any` or type assertions:

```typescript
// Should be fully type-safe:
const building = useBuildingStore.getState().buildings[someId];
if (building) {
    const resource = getProducedResource(building);
    if (resource) {
        const currentAmount = useResourceStore.getState().inventory[resource];
        const limit = useResourceStore.getState().limits[resource];
        // All strongly typed, no casts needed
    }
}
```

## 📊 Impact Assessment

**Blocking**: No - Code works, just less safe
**Workaround**: Type casts (currently used)
**Developer Impact**: Medium - More typo-prone, worse autocomplete
**Maintainability**: High - Harder to refactor safely

## 🔗 Related Issues
- ISSUE_001 (TypeScript strict mode in tsconfig)
- ISSUE_005 (Circular dependencies make typing harder)
