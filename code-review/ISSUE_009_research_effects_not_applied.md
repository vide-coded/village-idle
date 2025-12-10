# Issue 009: Research System Has No Effect on Gameplay (FEATURE_008)

## 🚨 Severity: HIGH

## 📋 Feature Reference
**FEATURE_008_Research_System** - Tech Tree & Effects

## 🔍 Issue Description

The research system is partially implemented but **research effects don't actually do anything**:

1. **Production Bonuses Don't Apply**
   - `getTechBonuses()` returns bonuses correctly
   - But production calculation doesn't use them consistently
   - Only called in one place: `calculateEfficiency` in productionUtils
   - But the bonus is applied incorrectly (see analysis below)

2. **Unlocked Buildings Not Gated**
   - `getUnlockedBuildings()` returns list of unlocked building IDs
   - But building menu doesn't check this list
   - All buildings are available from start regardless of research

3. **Unlocked Features Not Implemented**
   - `getUnlockedFeatures()` exists but nothing checks it
   - No features are actually gated behind research

### The Bonus Application Bug:

In `productionUtils.ts`:

```typescript
export function calculateEfficiency(villager: Villager, _building: Building, resourceType?: string): number {
    let efficiency = 1.0;
    
    // ... level, happiness, fatigue calculations ...
    
    // Research bonuses
    if (resourceType) {
        const techBonuses = useResearchStore.getState().getTechBonuses();
        const researchBonus = techBonuses[resourceType] || 0;
        efficiency *= (1 + researchBonus); // ⚠️ This looks correct...
    }
    
    return efficiency;
}
```

**Problem**: The `resourceType` parameter is the **output** resource (e.g., 'wheat'), but the bonus might be defined for a different key in the tech effect.

Example from technologies.ts (if it existed):
```typescript
{
    id: 'agriculture_1',
    effects: [
        { type: 'production_bonus', resource: 'wheat', value: 0.1 } // +10%
    ]
}
```

This would work IF the tech defines `resource: 'wheat'`, but what if it defines a more general bonus like `resource: 'crops'` or `resource: 'food'`? The current implementation is too rigid.

## 📍 Affected Files

- `/src/store/researchStore.ts` - Bonus retrieval works, but not used properly
- `/src/utils/productionUtils.ts` - Incomplete bonus application
- `/src/config/technologies.ts` - Needs review (file not examined yet)
- `/src/components/building/BuildMenu.tsx` - Doesn't filter by unlocked buildings
- Possibly other UI components that should check unlocked features

## 🎯 Expected Implementation

### Step 1: Define Technologies Properly

```typescript
// In config/technologies.ts (needs creation/expansion)
import type { TechNode } from '../types/research';

export const TECHNOLOGIES: Record<string, TechNode> = {
    agriculture_1: {
        id: 'agriculture_1',
        name: 'Basic Agriculture',
        description: 'Improves wheat farm production by 10%',
        cost: [
            { resource: 'wheat', amount: 50 },
            { resource: 'wood', amount: 20 },
        ],
        duration: 30, // 30 seconds for testing, should be 300+ for real game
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
            { resource: 'wood', amount: 30 },
        ],
        duration: 30,
        prerequisites: [],
        effects: [
            { type: 'production_bonus', resource: 'wood', value: 0.15 }
        ],
    },
    
    masonry: {
        id: 'masonry',
        name: 'Masonry',
        description: 'Unlocks paved roads and stone structures',
        cost: [
            { resource: 'stone', amount: 50 },
            { resource: 'wood', amount: 25 },
        ],
        duration: 60,
        prerequisites: [],
        effects: [
            { type: 'unlock_building', buildingId: 'stone_quarry_advanced' },
            { type: 'unlock_feature', feature: 'paved_roads' }
        ],
    },
    
    advanced_housing: {
        id: 'advanced_housing',
        name: 'Advanced Housing',
        description: 'Unlocks medium houses',
        cost: [
            { resource: 'wood', amount: 100 },
            { resource: 'stone', amount: 50 },
        ],
        duration: 120,
        prerequisites: ['masonry'],
        effects: [
            { type: 'unlock_building', buildingId: 'house_medium' }
        ],
    },
    
    time_management: {
        id: 'time_management',
        name: 'Time Management',
        description: 'Villagers are more efficient, reducing fatigue gain from work',
        cost: [
            { resource: 'bread', amount: 30 },
            { resource: 'planks', amount: 20 },
        ],
        duration: 180,
        prerequisites: [],
        effects: [
            { type: 'unlock_feature', feature: 'reduced_fatigue' }
        ],
    },
};

export function getTechnologyById(id: string): TechNode | null {
    return TECHNOLOGIES[id] || null;
}

export function getAllTechnologies(): TechNode[] {
    return Object.values(TECHNOLOGIES);
}
```

### Step 2: Fix Production Bonus Application

The current implementation is actually correct for basic cases, but we should add logging:

```typescript
// In productionUtils.ts - calculateEfficiency
export function calculateEfficiency(villager: Villager, building: Building, resourceType?: string): number {
    let efficiency = 1.0;
    
    // Level bonus: +5% per level above 1
    const levelBonus = 1 + ((villager.level - 1) * 0.05);
    efficiency *= levelBonus;
    
    // Happiness bonus
    if (villager.stats.happiness >= 80) {
        efficiency *= 1.1;
    }
    
    // Fatigue malus
    if (villager.stats.fatigue >= 80) {
        efficiency *= 0.5;
    }
    if (villager.stats.fatigue >= 100) {
        efficiency = 0;
    }
    
    // Trait modifiers
    if (villager.traits.includes('hardworking')) {
        efficiency *= 1.1;
    }
    if (villager.traits.includes('lazy')) {
        efficiency *= 0.9;
    }
    
    // ⭐ Research bonuses (with logging)
    if (resourceType) {
        const techBonuses = useResearchStore.getState().getTechBonuses();
        const researchBonus = techBonuses[resourceType] || 0;
        
        if (researchBonus > 0) {
            const beforeBonus = efficiency;
            efficiency *= (1 + researchBonus);
            console.log(`🔬 Research bonus for ${resourceType}: +${(researchBonus * 100).toFixed(0)}% (${beforeBonus.toFixed(2)} → ${efficiency.toFixed(2)})`);
        }
    }
    
    return efficiency;
}
```

### Step 3: Gate Buildings Behind Research

```typescript
// In components/building/BuildMenu.tsx (or wherever buildings are listed)
import { useResearchStore } from '../../store/researchStore';

function BuildMenu() {
    const unlockedBuildings = useResearchStore(state => state.getUnlockedBuildings());
    
    // Get all buildings
    const allBuildings = Object.values(BUILDINGS);
    
    // Filter to only show available buildings
    const availableBuildings = allBuildings.filter(building => {
        // Check if building requires research
        const requiresResearch = BUILDING_RESEARCH_REQUIREMENTS[building.id];
        
        if (!requiresResearch) {
            return true; // No research required, always available
        }
        
        // Check if unlocked via research
        return unlockedBuildings.includes(building.id);
    });
    
    return (
        <div className="build-menu">
            {availableBuildings.map(building => (
                <BuildingButton key={building.id} building={building} />
            ))}
        </div>
    );
}
```

Define which buildings need research:

```typescript
// In config/buildings.ts or separate file
export const BUILDING_RESEARCH_REQUIREMENTS: Record<string, boolean> = {
    // Basic buildings: No research required
    wheat_farm: false,
    forest: false,
    stone_mine: false,
    well: false,
    house_small: false,
    warehouse: false,
    
    // Advanced buildings: Require research
    house_medium: true, // Requires 'advanced_housing'
    bakery: true,       // Requires 'milling_tech'
    sawmill: true,      // Requires 'woodworking'
    plaza: true,        // Requires 'community_planning'
    silo: true,         // Requires 'storage_tech'
};
```

### Step 4: Apply Feature Unlocks

```typescript
// In utils/featureFlags.ts (new file)
import { useResearchStore } from '../store/researchStore';

export function isFeatureUnlocked(feature: string): boolean {
    const unlockedFeatures = useResearchStore.getState().getUnlockedFeatures();
    return unlockedFeatures.includes(feature);
}

// Then use in various places:

// In villager fatigue update:
const fatigueGainRate = isFeatureUnlocked('reduced_fatigue') 
    ? FATIGUE_GAIN_PER_WORK_HOUR * 0.75  // 25% reduction
    : FATIGUE_GAIN_PER_WORK_HOUR;

// In building menu:
const canBuildPavedRoads = isFeatureUnlocked('paved_roads');

// In trade UI (future):
const canTrade = isFeatureUnlocked('trade_routes');
```

### Step 5: Add Research Notifications

```typescript
// In researchStore.ts - completeResearch
completeResearch: (techId: string) => {
    const state = get();
    
    if (state.activeResearch?.techId !== techId) return;
    
    const tech = getTechnologyById(techId);
    
    set(state => ({
        unlockedTechs: [...state.unlockedTechs, techId],
        activeResearch: null
    }));
    
    // ⭐ Enhanced notification
    if (tech && typeof window !== 'undefined') {
        // Detailed notification
        const effects = tech.effects.map(effect => {
            switch (effect.type) {
                case 'production_bonus':
                    return `+${(effect.value * 100).toFixed(0)}% ${effect.resource} production`;
                case 'unlock_building':
                    return `Unlocked building: ${effect.buildingId}`;
                case 'unlock_feature':
                    return `Unlocked: ${effect.feature}`;
                default:
                    return '';
            }
        }).filter(Boolean).join(', ');
        
        window.dispatchEvent(new CustomEvent('research-complete', {
            detail: { 
                techId, 
                techName: tech.name,
                effects
            }
        }));
    }
},
```

## 🧪 Acceptance Criteria

Per FEATURE_008:

```gherkin
GIVEN je débloque "Agriculture I"
THEN la production de blé augmente de 10%
AND je peux le vérifier dans les stats de production

GIVEN je débloque "Maçonnerie"
THEN le bâtiment "Route Pavée" apparaît dans le menu construction
AND il n'était pas disponible avant

GIVEN je recherche "Gestion du Temps" (en cours)
WHEN 1h s'écoule
THEN la recherche passe en "Terminée"
AND les bonus sont appliqués
AND une notification apparaît
```

**Current Status**: ❌ FAILING - Bonuses don't apply, buildings not gated

## 📊 Impact Assessment

**Blocking**: High - Core progression system doesn't work
**Workaround**: None - Research is pointless currently
**User Impact**: Critical - No sense of progression
**Gameplay Depth**: Lost - Tech tree has no purpose

## 🔗 Related Issues
- ISSUE_010 (No UI for tech tree visualization)
- ISSUE_011 (Research notifications not implemented)
- ISSUE_012 (Game balance broken without working research)
