# Issue 011: No Villager Home Assignment Logic (FEATURE_005)

## 🚨 Severity: MEDIUM

## 📋 Feature Reference
**FEATURE_005_Villager_Core** - Housing and Population Management

## 🔍 Issue Description

The villager store has `homeId` tracking and `assignHome()` action, but:

1. **No Automatic Assignment**: When a villager is recruited, they're not automatically assigned to an available house
2. **No Validation**: `assignHome()` doesn't check if the house has capacity
3. **No Capacity Tracking**: Houses don't track which villagers are assigned to them
4. **Population Cap Works, But**: The `getPopulationCapacity()` calculates max capacity, but doesn't verify actual assignments

### Current State:

```typescript
// In villagerStore.ts - assignHome
assignHome: (villagerId: string, buildingId: string | null) => {
    // ... basic checks ...
    
    // ⚠️ No capacity validation!
    // A house_small (2 capacity) could have 10 villagers assigned
    
    set((state) => ({
        villagers: {
            ...state.villagers,
            [villagerId]: {
                ...villager,
                homeId: buildingId,
            },
        },
    }));

    return { success: true };
},
```

### What Should Happen:

Per FEATURE_005 spec (RG-001):
> **Limite Population**: `Population Max = Somme(Lits dans Habitations)`. On ne peut pas recruter au-delà.

The spec says you can't recruit beyond capacity, which works. But it doesn't say villagers are automatically assigned homes, nor does it prevent over-assigning to one house.

## 📍 Affected Files

- `/src/store/villagerStore.ts` - `assignHome` action lacks validation
- `/src/store/buildingStore.ts` - Buildings don't track residents
- `/src/types/building.ts` - No resident tracking in Building interface

## 🎯 Expected Implementation

### Option 1: Track Residents in Building (Recommended)

```typescript
// In types/building.ts
export interface Building {
    // ... existing fields
    
    // For residential buildings
    residents?: {
        villagerIds: string[];
        capacity: number; // From building definition
    };
}
```

```typescript
// In buildingStore.ts - when building residential
const newBuilding: Building = {
    // ... other fields ...
    
    residents: definition.category === 'residential' ? {
        villagerIds: [],
        capacity: definition.levels[level].residentCapacity || 0,
    } : undefined,
};
```

```typescript
// In villagerStore.ts - Enhanced assignHome
assignHome: (villagerId: string, buildingId: string | null) => {
    const state = get();
    const villager = state.villagers[villagerId];

    if (!villager) {
        return { success: false, error: 'Villager not found' };
    }

    // If assigning to a building
    if (buildingId) {
        const buildingStore = useBuildingStore.getState();
        const building = buildingStore.buildings[buildingId];
        
        if (!building) {
            return { success: false, error: 'Building not found' };
        }

        // ⭐ NEW: Check if building is residential
        const definition = getBuildingDefinition(building.type);
        if (definition.category !== 'residential') {
            return { success: false, error: 'Building is not a house' };
        }

        // ⭐ NEW: Check capacity
        if (building.residents) {
            const currentResidents = building.residents.villagerIds.length;
            const capacity = building.residents.capacity;
            
            if (currentResidents >= capacity) {
                return { success: false, error: 'House is full' };
            }
            
            // Add villager to building's resident list
            buildingStore.addResident(buildingId, villagerId);
        }
    }
    
    // If unassigning or changing homes
    if (villager.homeId && villager.homeId !== buildingId) {
        const buildingStore = useBuildingStore.getState();
        buildingStore.removeResident(villager.homeId, villagerId);
    }

    // Update villager
    set((state) => ({
        villagers: {
            ...state.villagers,
            [villagerId]: {
                ...villager,
                homeId: buildingId,
            },
        },
    }));

    return { success: true };
},
```

```typescript
// In buildingStore.ts - Add resident management actions
addResident: (buildingId: string, villagerId: string) => {
    set((state) => {
        const building = state.buildings[buildingId];
        if (!building?.residents) return state;
        
        // Don't add if already present
        if (building.residents.villagerIds.includes(villagerId)) {
            return state;
        }
        
        return {
            buildings: {
                ...state.buildings,
                [buildingId]: {
                    ...building,
                    residents: {
                        ...building.residents,
                        villagerIds: [...building.residents.villagerIds, villagerId],
                    },
                },
            },
        };
    });
},

removeResident: (buildingId: string, villagerId: string) => {
    set((state) => {
        const building = state.buildings[buildingId];
        if (!building?.residents) return state;
        
        return {
            buildings: {
                ...state.buildings,
                [buildingId]: {
                    ...building,
                    residents: {
                        ...building.residents,
                        villagerIds: building.residents.villagerIds.filter(id => id !== villagerId),
                    },
                },
            },
        };
    });
},
```

### Option 2: Auto-Assign on Recruitment (Simpler)

```typescript
// In villagerStore.ts - recruitVillager
recruitVillager: () => {
    const state = get();
    const { current, max } = state.getPopulationCapacity();

    if (current >= max) {
        return { success: false, error: 'Population limit reached. Build more houses!' };
    }

    // Generate villager
    const newVillager: Villager = {
        // ... create villager ...
        homeId: null, // Will be assigned below
    };

    // ⭐ NEW: Auto-assign to available house
    const availableHome = findAvailableHome();
    if (availableHome) {
        newVillager.homeId = availableHome;
    }

    set((state) => ({
        villagers: {
            ...state.villagers,
            [newVillager.id]: newVillager,
        },
        lastRecruitmentTime: now,
    }));

    return { success: true, villagerId: newVillager.id };
},

// Helper function
function findAvailableHome(): string | null {
    const buildingStore = useBuildingStore.getState();
    const villagerStore = useVillagerStore.getState();
    
    // Get all residential buildings
    const houses = Object.values(buildingStore.buildings).filter(
        b => getBuildingDefinition(b.type).category === 'residential'
    );
    
    for (const house of houses) {
        const definition = getBuildingDefinition(house.type);
        const capacity = definition.levels[house.level].residentCapacity || 0;
        
        // Count current residents
        const currentResidents = Object.values(villagerStore.villagers).filter(
            v => v.homeId === house.id
        ).length;
        
        if (currentResidents < capacity) {
            return house.id; // Found available space
        }
    }
    
    return null; // No space available
}
```

### Option 3: Hybrid Approach (Best UX)

- Auto-assign villagers when they join
- Allow manual reassignment via UI
- Validate capacity on manual assignment
- Show house occupancy in building info panel

## 💡 Design Questions

1. **Should homeless villagers be allowed?**
   - Option A: No - Can't recruit if no housing available (strict)
   - Option B: Yes - Can recruit but unhappiness penalty if homeless (flexible)
   - **Recommendation**: Option A for MVP, Option B for polish

2. **What happens when a house is destroyed?**
   - Current: Villagers become homeless (homeId becomes invalid)
   - Should: Force reassignment or show warning

3. **Should houses affect villager stats?**
   - Small house: No bonus
   - Medium house: +5% happiness
   - Large house (future): +10% happiness
   - Could be a research effect or building passive

## 🧪 Acceptance Criteria

```gherkin
GIVEN un village avec 1 maison (capacité 2)
AND 2 villageois déjà assignés
WHEN j'essaye de recruter un 3ème villageois
THEN le recrutement est bloqué
AND un message indique "Construisez plus de maisons"

GIVEN un nouveau villageois est recruté
WHEN il rejoint le village
THEN il est automatiquement assigné à une maison disponible
AND l'occupation de la maison augmente

GIVEN j'essaye d'assigner un villageois à une maison pleine
THEN l'assignation échoue
AND un message indique "Maison pleine"
```

## 📊 Impact Assessment

**Blocking**: Low - Game works without detailed home assignment
**Workaround**: Current capacity check prevents over-population
**User Impact**: Medium - No control over who lives where
**Polish**: Important for full game experience

## 🔗 Related Issues
- ISSUE_004 (Similar tracking issue for building storage)
- ISSUE_012 (Building info panel should show occupancy)
