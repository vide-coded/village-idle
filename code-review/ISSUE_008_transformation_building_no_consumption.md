# Issue 008: No Transformation Building Resource Consumption (FEATURE_003 & 007)

## 🚨 Severity: HIGH

## 📋 Feature Reference
**FEATURE_003_Building_System** - Transformation Buildings
**FEATURE_007_Job_Assignment** - Production Logic

## 🔍 Issue Description

Transformation buildings (Bakery, Sawmill) are defined in the config but don't actually consume input resources. According to the spec and building descriptions:

- **Bakery**: "Transforms wheat into bread" - Should consume wheat to produce bread
- **Sawmill**: "Processes raw wood into planks" - Should consume wood to produce planks

**Current Behavior**: These buildings produce output resources (bread, planks) without consuming any inputs. They work exactly like basic production buildings.

### The Missing Logic:

In `productionUtils.ts` and `buildingStore.ts`:

1. **No input resource checking** - `canProduce` doesn't verify input availability
2. **No consumption logic** - `processProduction` only adds output, never removes input
3. **No consumption ratios** - Building config has no field for input:output ratios

### What the Spec Says:

Per FEATURE_003:
> **Transformation Buildings**: Process raw materials into refined goods. Must have input resources to operate.

Per building descriptions (buildings.ts):
```typescript
bakery: {
    description: 'Transforms wheat into bread',
    // But no consumption defined!
}
```

## 📍 Affected Files

- `/src/config/buildings.ts` - Missing consumption definitions
- `/src/utils/productionUtils.ts` - No consumption logic in `canProduce` or calculation
- `/src/store/buildingStore.ts` - `processProduction` doesn't remove input resources
- `/src/types/building.ts` - No consumption tracking in Building interface

## 🎯 Expected Implementation

### Step 1: Add Consumption to Building Config

```typescript
// In config/buildings.ts - BuildingLevelStats interface
export interface BuildingLevelStats {
    cost: { resource: ResourceType; amount: number }[];
    productionRate?: number; // Output per hour
    consumption?: { resource: ResourceType; amount: number }[]; // ⭐ NEW: Input per production cycle
    consumptionRatio?: number; // ⭐ NEW: Input:Output ratio (default 1:1)
    storageCapacity?: number;
    residentCapacity?: number;
    buildTime: number;
}

// Example: Bakery
bakery: {
    id: 'bakery',
    name: 'Bakery',
    description: 'Transforms wheat into bread',
    category: 'transformation',
    width: 1,
    height: 1,
    emoji: '🥖',
    levels: {
        1: {
            cost: [
                { resource: 'wood', amount: 20 },
                { resource: 'stone', amount: 10 },
            ],
            productionRate: 360, // 360 bread per hour
            consumption: [
                { resource: 'wheat', amount: 360 } // ⭐ Consumes 360 wheat per hour
            ],
            consumptionRatio: 1.0, // 1 wheat → 1 bread
            buildTime: 10,
        },
        // ... other levels
    },
},

// Example: Sawmill  
sawmill: {
    id: 'sawmill',
    name: 'Sawmill',
    description: 'Processes raw wood into planks',
    category: 'transformation',
    width: 1,
    height: 1,
    emoji: '🪚',
    levels: {
        1: {
            cost: [
                { resource: 'wood', amount: 25 },
                { resource: 'stone', amount: 15 },
            ],
            productionRate: 360, // 360 planks per hour
            consumption: [
                { resource: 'wood', amount: 720 } // ⭐ Consumes 720 wood per hour (2:1 ratio)
            ],
            consumptionRatio: 0.5, // 2 wood → 1 plank
            buildTime: 12,
        },
        // ... other levels
    },
},
```

### Step 2: Update Production Utils

```typescript
// In productionUtils.ts

/**
 * Check if building has enough input resources to produce
 */
export function hasInputResources(building: Building): boolean {
    const definition = getBuildingDefinition(building.type);
    const levelStats = definition.levels[building.level];
    
    if (!levelStats.consumption) {
        return true; // No consumption required (basic production building)
    }
    
    const resourceStore = useResourceStore.getState();
    
    // Check all required inputs
    for (const { resource, amount } of levelStats.consumption) {
        // Calculate per-tick consumption (amount is per hour)
        const perTickAmount = amount / 3600000; // Convert to per-millisecond
        
        if (resourceStore.inventory[resource] < perTickAmount) {
            return false; // Not enough input
        }
    }
    
    return true;
}

/**
 * Modified canProduce to check input resources
 */
export function canProduce(
    building: Building,
    villager: Villager | null,
    currentActivity: string | null
): boolean {
    // ... existing checks (worker, status, activity) ...
    
    // ⭐ NEW: Check input resources for transformation buildings
    if (!hasInputResources(building)) {
        return false;
    }
    
    // ... existing storage check ...
    
    return true;
}

/**
 * Calculate and consume input resources for production
 * Returns the actual production amount (may be limited by inputs)
 */
export function calculateAndConsumeInputs(
    building: Building,
    efficiency: number,
    deltaTimeMs: number
): number {
    const definition = getBuildingDefinition(building.type);
    const levelStats = definition.levels[building.level];
    
    if (!levelStats.consumption) {
        // No consumption, return full production
        return calculateProduction(building, efficiency, deltaTimeMs);
    }
    
    const resourceStore = useResourceStore.getState();
    const baseProduction = calculateProduction(building, efficiency, deltaTimeMs);
    
    // Calculate how much we can actually produce based on available inputs
    let actualProduction = baseProduction;
    
    for (const { resource, amount } of levelStats.consumption) {
        const consumptionRate = amount / (60 * 60 * 1000); // Per millisecond
        const requiredInput = consumptionRate * deltaTimeMs * efficiency;
        const available = resourceStore.inventory[resource];
        
        if (available < requiredInput) {
            // Not enough input, scale down production
            const productionScaleFactor = available / requiredInput;
            actualProduction = Math.min(actualProduction, baseProduction * productionScaleFactor);
        }
    }
    
    // Consume the inputs
    for (const { resource, amount } of levelStats.consumption) {
        const consumptionRate = amount / (60 * 60 * 1000);
        const toConsume = consumptionRate * deltaTimeMs * efficiency * (actualProduction / baseProduction);
        resourceStore.removeResource(resource as ResourceType, toConsume);
    }
    
    return actualProduction;
}
```

### Step 3: Update Building Store

```typescript
// In buildingStore.ts - processProduction

if (canProduce(building, villager, currentActivity)) {
    const resourceType = getProducedResource(building);
    
    if (resourceType && (resourceType as string) in resourceStore.inventory) {
        // Calculate efficiency
        const efficiency = calculateEfficiency(villager, building, resourceType || undefined);
        const deltaTime = now - building.lastProductionTick;
        
        // ⭐ NEW: Calculate and consume inputs, get actual production
        const production = calculateAndConsumeInputs(building, efficiency, deltaTime);
        
        if (production > 0) {
            // Add output resource
            resourceStore.addResource(resourceType as ResourceType, production);
            console.log(`  ✅ Produced ${production.toFixed(2)} ${resourceType}`);
            
            // Check if production was limited by inputs
            const fullProduction = calculateProduction(building, efficiency, deltaTime);
            if (production < fullProduction) {
                console.log(`  ⚠️ Production limited by input resources (${(production/fullProduction*100).toFixed(1)}%)`);
            }
            
            productionCount++;
            
            // Award XP
            const xp = calculateProductionXP(production);
            if (xp > 0) {
                villagerStore.addXP(building.assignedVillagerId, xp);
            }
        }
        
        // Update building state
        updates[id] = {
            currentEfficiency: efficiency,
            lastProductionTick: now,
        };
    }
}
```

### Step 4: Add UI Indicators

Buildings should show input resource requirements:

```tsx
// In BuildingInfoPanel.tsx
{definition.category === 'transformation' && levelStats.consumption && (
    <div className="mt-2">
        <h4 className="text-sm font-semibold">Consumes:</h4>
        {levelStats.consumption.map(({ resource, amount }) => (
            <div key={resource} className="flex items-center gap-2">
                <span>{RESOURCES[resource].emoji}</span>
                <span>{amount}/hour</span>
            </div>
        ))}
    </div>
)}

{definition.category === 'transformation' && (
    <div className="mt-2 text-sm">
        <span className="text-yellow-400">⚠️</span> Requires input resources to operate
    </div>
)}
```

## 💡 Design Considerations

### Consumption Ratios

Should consumption = production (1:1) or be higher?

**Option A: 1:1 Ratio** (Simple)
- 1 wheat → 1 bread
- 1 wood → 1 plank
- **Pro**: Easy to understand
- **Con**: No resource sink, no strategic trade-offs

**Option B: Lossy Transformation** (Recommended)
- 2 wheat → 1 bread (50% efficiency)
- 2 wood → 1 plank (50% efficiency)
- **Pro**: Creates resource sinks, strategic decisions
- **Con**: Must balance carefully

**Option C: Varying by Building**
- Bakery: 1 wheat → 1 bread (efficient)
- Sawmill: 2 wood → 1 plank (wasteful, but planks are more valuable)

### Recommendation: Use Option B (Lossy)
- Makes transformation buildings a strategic choice
- Creates demand for more primary production buildings
- Higher-tier resources should be more valuable

## 🧪 Acceptance Criteria

```gherkin
GIVEN un boulanger travaillant dans une Boulangerie
AND il y a 100 Blé disponible
WHEN la production tourne pendant 1 heure
THEN 360 Pain est produit
AND 360 Blé est consommé (ratio 1:1)
AND le stock de Blé passe à 0

GIVEN une Scierie fonctionnelle
AND il n'y a que 10 Bois disponible
WHEN la production essaye de tourner
THEN la production est ralentie ou stoppée
AND un avertissement s'affiche "Manque de Bois"
```

## 📊 Impact Assessment

**Blocking**: High - Core transformation mechanic missing
**Workaround**: None - Creates infinite resources from nothing
**Gameplay Impact**: Critical - Breaks game economy
**User Impact**: High - Makes transformation buildings overpowered

## 🔗 Related Issues
- ISSUE_004 (Building storage system also incomplete)
- ISSUE_012 (Resource balance will need retuning after this fix)
