# 📅 Phase 3 - Day 3: Feature Flags Implementation

**Goal**: Implement research-unlocked features (advanced mechanics, new buildings)  
**Estimated Time**: 8 hours  
**Priority**: 🟡 High

---

## 🎯 Objectives

By end of day:
- ✅ Feature flag system implemented
- ✅ Research-unlocked features properly gated
- ✅ Storage system unlocked via research
- ✅ Advanced production mechanics unlocked
- ✅ UI shows locked/unlocked state

---

## 📋 Pre-Flight Checklist

Before starting:
- [ ] Day 1 completed (Research effects working)
- [ ] Day 2 completed (Building unlocks working)
- [ ] Research store has feature checking capability
- [ ] Technologies config includes feature unlocks
- [ ] No TypeScript errors

---

## 🔨 Implementation Tasks

### Task 1: Create Feature Flag System (2 hours)

#### 1.1 Enhance Research Store

Update `src/store/researchStore.ts`:

```typescript
// Add to research store
interface ResearchState {
  // ... existing state
  hasFeature: (featureId: string) => boolean;
  getUnlockedFeatures: () => string[];
}

// Add feature checking
hasFeature: (featureId) => {
  const state = get();
  return state.completed.some(techId => {
    const tech = technologies[techId];
    return tech?.effects.some(effect => 
      effect.type === 'feature' && effect.featureId === featureId
    );
  });
},

getUnlockedFeatures: () => {
  const state = get();
  const features: string[] = [];
  
  state.completed.forEach(techId => {
    const tech = technologies[techId];
    tech?.effects.forEach(effect => {
      if (effect.type === 'feature') {
        features.push(effect.featureId);
      }
    });
  });
  
  return features;
}
```

#### 1.2 Define Feature Types

Create `src/types/features.ts`:

```typescript
export type FeatureId = 
  | 'storage_system'
  | 'resource_storage'
  | 'building_efficiency'
  | 'advanced_production'
  | 'resource_trading'
  | 'automation';

export interface FeatureDefinition {
  id: FeatureId;
  name: string;
  description: string;
  requiredTech: string;
  category: 'production' | 'storage' | 'trading' | 'automation';
}

export const FEATURES: Record<FeatureId, FeatureDefinition> = {
  storage_system: {
    id: 'storage_system',
    name: 'Storage System',
    description: 'Enables resource storage capacity management',
    requiredTech: 'storage',
    category: 'storage'
  },
  resource_storage: {
    id: 'resource_storage',
    name: 'Resource Storage',
    description: 'Track and limit resource storage',
    requiredTech: 'storage',
    category: 'storage'
  },
  building_efficiency: {
    id: 'building_efficiency',
    name: 'Building Efficiency',
    description: 'Buildings gain efficiency bonuses',
    requiredTech: 'construction_techniques',
    category: 'production'
  },
  advanced_production: {
    id: 'advanced_production',
    name: 'Advanced Production',
    description: 'Unlock advanced production mechanics',
    requiredTech: 'advanced_tools',
    category: 'production'
  },
  resource_trading: {
    id: 'resource_trading',
    name: 'Resource Trading',
    description: 'Enable resource trading system',
    requiredTech: 'trade',
    category: 'trading'
  },
  automation: {
    id: 'automation',
    name: 'Automation',
    description: 'Auto-assign villagers to production',
    requiredTech: 'organization',
    category: 'automation'
  }
};
```

#### Deliverable
- [ ] Feature flag system in research store
- [ ] Feature type definitions created
- [ ] Store methods tested in console

---

### Task 2: Implement Storage System Feature (2 hours)

#### 2.1 Update Resource Store for Storage

Update `src/store/resourceStore.ts`:

```typescript
interface ResourceState {
  // ... existing state
  storageCapacity: Record<ResourceType, number>;
  hasStorageFeature: () => boolean;
  getStorageRemaining: (resource: ResourceType) => number;
  canAddResource: (resource: ResourceType, amount: number) => boolean;
}

const createResourceStore = create<ResourceState>((set, get) => ({
  // ... existing state
  storageCapacity: {
    food: Infinity,
    wood: Infinity,
    stone: Infinity,
    gold: Infinity
  },

  hasStorageFeature: () => {
    return useResearchStore.getState().hasFeature('storage_system');
  },

  getStorageRemaining: (resource) => {
    const state = get();
    if (!state.hasStorageFeature()) {
      return Infinity; // No limit if feature not unlocked
    }
    return state.storageCapacity[resource] - state.resources[resource];
  },

  canAddResource: (resource, amount) => {
    const state = get();
    if (!state.hasStorageFeature()) {
      return true; // No limit if feature not unlocked
    }
    return state.resources[resource] + amount <= state.storageCapacity[resource];
  },

  addResource: (resource, amount) => {
    const state = get();
    
    // Check storage limit if feature enabled
    if (state.hasStorageFeature()) {
      const remaining = state.getStorageRemaining(resource);
      amount = Math.min(amount, remaining);
      
      if (amount <= 0) {
        console.warn(`Storage full for ${resource}`);
        return;
      }
    }
    
    set(state => ({
      resources: {
        ...state.resources,
        [resource]: state.resources[resource] + amount
      }
    }));
  }
}));
```

#### 2.2 Update Production to Respect Storage

Update `src/utils/productionUtils.ts`:

```typescript
export function applyProduction(building: Building, deltaTime: number) {
  const resourceStore = useResourceStore.getState();
  const production = calculateProduction(building, building.efficiency, deltaTime);
  
  if (production && production.amount > 0) {
    // Check if can add to storage
    if (resourceStore.canAddResource(production.resource, production.amount)) {
      resourceStore.addResource(production.resource, production.amount);
      
      console.log(`[Production] ${building.type} produced ${production.amount.toFixed(2)} ${production.resource}`);
    } else {
      const remaining = resourceStore.getStorageRemaining(production.resource);
      if (remaining > 0) {
        resourceStore.addResource(production.resource, remaining);
        console.warn(`[Production] Storage full, only added ${remaining.toFixed(2)} ${production.resource}`);
      } else {
        console.warn(`[Production] Storage full, ${production.resource} production wasted`);
      }
    }
  }
}
```

#### Deliverable
- [ ] Storage capacity tracking implemented
- [ ] Production respects storage limits
- [ ] Warning messages when storage full

---

### Task 3: Update Technologies Config (1 hour)

#### 3.1 Add Feature Unlocks to Technologies

Update `src/config/technologies.ts`:

```typescript
export const technologies = {
  // ... existing techs
  
  storage: {
    id: 'storage',
    name: 'Storage',
    description: 'Unlock resource storage system',
    cost: { food: 0, wood: 100, stone: 50, gold: 0 },
    researchTime: 60,
    requirements: [],
    effects: [
      {
        type: 'feature' as const,
        featureId: 'storage_system',
        description: 'Unlocks storage capacity management'
      },
      {
        type: 'feature' as const,
        featureId: 'resource_storage',
        description: 'Enables resource storage limits'
      }
    ],
    icon: '📦'
  },
  
  construction_techniques: {
    id: 'construction_techniques',
    name: 'Construction Techniques',
    description: 'Improved building efficiency',
    cost: { food: 0, wood: 150, stone: 100, gold: 0 },
    researchTime: 90,
    requirements: ['agriculture_i'],
    effects: [
      {
        type: 'feature' as const,
        featureId: 'building_efficiency',
        description: 'Buildings gain efficiency bonuses'
      },
      {
        type: 'bonus' as const,
        target: 'building_speed',
        value: 0.15,
        description: '+15% building construction speed'
      }
    ],
    icon: '🏗️'
  },
  
  advanced_tools: {
    id: 'advanced_tools',
    name: 'Advanced Tools',
    description: 'Unlock advanced production mechanics',
    cost: { food: 0, wood: 200, stone: 150, gold: 50 },
    researchTime: 120,
    requirements: ['construction_techniques'],
    effects: [
      {
        type: 'feature' as const,
        featureId: 'advanced_production',
        description: 'Enables advanced production mechanics'
      },
      {
        type: 'bonus' as const,
        target: 'wood',
        value: 0.20,
        description: '+20% wood production'
      },
      {
        type: 'bonus' as const,
        target: 'stone',
        value: 0.20,
        description: '+20% stone production'
      }
    ],
    icon: '⚒️'
  },
  
  organization: {
    id: 'organization',
    name: 'Organization',
    description: 'Unlock automation features',
    cost: { food: 100, wood: 100, stone: 100, gold: 100 },
    researchTime: 180,
    requirements: ['advanced_tools'],
    effects: [
      {
        type: 'feature' as const,
        featureId: 'automation',
        description: 'Enables auto-assignment of villagers'
      }
    ],
    icon: '⚙️'
  }
};
```

#### Deliverable
- [ ] Feature unlocks added to technologies
- [ ] Technologies properly chained
- [ ] Icons and descriptions clear

---

### Task 4: Update UI to Show Feature State (2 hours)

#### 4.1 Create Feature Badge Component

Create `src/components/research/FeatureBadge.tsx`:

```typescript
import React from 'react';
import { useResearchStore } from '../../store/researchStore';
import { FEATURES, type FeatureId } from '../../types/features';

interface FeatureBadgeProps {
  featureId: FeatureId;
  showWhenLocked?: boolean;
}

export const FeatureBadge: React.FC<FeatureBadgeProps> = ({ 
  featureId, 
  showWhenLocked = false 
}) => {
  const hasFeature = useResearchStore(state => state.hasFeature(featureId));
  const feature = FEATURES[featureId];
  
  if (!hasFeature && !showWhenLocked) {
    return null;
  }
  
  return (
    <div 
      className={`
        inline-flex items-center gap-1 px-2 py-1 rounded text-xs
        ${hasFeature 
          ? 'bg-green-100 text-green-800 border border-green-300' 
          : 'bg-gray-100 text-gray-500 border border-gray-300'
        }
      `}
      title={feature.description}
    >
      {hasFeature ? '✓' : '🔒'}
      <span>{feature.name}</span>
    </div>
  );
};
```

#### 4.2 Show Storage Status in Resource Display

Update `src/components/resources/ResourceDisplay.tsx`:

```typescript
import { useResourceStore } from '../../store/resourceStore';
import { useResearchStore } from '../../store/researchStore';

export const ResourceDisplay: React.FC<{ resource: ResourceType }> = ({ resource }) => {
  const amount = useResourceStore(state => state.resources[resource]);
  const hasStorage = useResearchStore(state => state.hasFeature('storage_system'));
  const capacity = useResourceStore(state => state.storageCapacity[resource]);
  const remaining = useResourceStore(state => state.getStorageRemaining(resource));
  
  return (
    <div className="resource-display">
      <span className="resource-icon">{getResourceIcon(resource)}</span>
      <span className="resource-amount">{Math.floor(amount)}</span>
      
      {hasStorage && capacity !== Infinity && (
        <span className="resource-capacity text-gray-500 text-sm">
          / {capacity}
        </span>
      )}
      
      {hasStorage && remaining < 100 && (
        <span className="storage-warning text-orange-500 text-xs ml-2">
          ⚠️ Low storage
        </span>
      )}
    </div>
  );
};
```

#### 4.3 Add Feature List to Research Panel

Create `src/components/research/UnlockedFeatures.tsx`:

```typescript
import React from 'react';
import { useResearchStore } from '../../store/researchStore';
import { FEATURES } from '../../types/features';
import { FeatureBadge } from './FeatureBadge';

export const UnlockedFeatures: React.FC = () => {
  const unlockedFeatures = useResearchStore(state => state.getUnlockedFeatures());
  
  if (unlockedFeatures.length === 0) {
    return null;
  }
  
  return (
    <div className="unlocked-features bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
      <h3 className="text-sm font-semibold text-blue-900 mb-2">
        🎉 Unlocked Features
      </h3>
      <div className="flex flex-wrap gap-2">
        {unlockedFeatures.map(featureId => (
          <FeatureBadge 
            key={featureId} 
            featureId={featureId as any}
          />
        ))}
      </div>
    </div>
  );
};
```

Add to research panel in `src/components/research/ResearchPanel.tsx`:

```typescript
import { UnlockedFeatures } from './UnlockedFeatures';

export const ResearchPanel: React.FC = () => {
  return (
    <div className="research-panel">
      {/* ... existing research UI ... */}
      
      <UnlockedFeatures />
    </div>
  );
};
```

#### Deliverable
- [ ] Feature badge component created
- [ ] Storage status shown in UI
- [ ] Unlocked features list in research panel

---

### Task 5: Testing & Verification (1 hour)

#### 5.1 Test Feature Unlocking

Test in browser console:

```javascript
// 1. Check initial state
useResearchStore.getState().hasFeature('storage_system') // false

// 2. Unlock storage tech
useResearchStore.getState().completeResearch('storage')

// 3. Verify feature unlocked
useResearchStore.getState().hasFeature('storage_system') // true
useResearchStore.getState().getUnlockedFeatures() // ['storage_system', 'resource_storage']

// 4. Test storage limits
useResourceStore.getState().storageCapacity.food = 1000
useResourceStore.getState().resources.food = 950
useResourceStore.getState().addResource('food', 100) // Should only add 50
useResourceStore.getState().resources.food // Should be 1000
```

#### 5.2 Manual Testing Checklist

- [ ] Features locked by default
- [ ] Researching tech unlocks features
- [ ] Storage system works when unlocked
- [ ] Storage limits enforced
- [ ] UI shows locked/unlocked state
- [ ] Feature badges display correctly
- [ ] Storage warnings appear when nearly full
- [ ] Production stops when storage full

#### 5.3 Console Logging

Add debug logs:

```typescript
// In research store when completing research
console.log('[Research] Unlocked features:', getUnlockedFeatures());

// In resource store when storage full
console.warn('[Storage] Cannot add resource, storage full');
```

#### Deliverable
- [ ] All tests passing
- [ ] Feature unlocking verified
- [ ] Storage system functional
- [ ] UI updates correctly

---

## 🎯 End-of-Day Checklist

### Functionality
- [ ] Feature flag system implemented
- [ ] Storage system unlocked via research
- [ ] Storage limits enforced
- [ ] UI shows feature state
- [ ] Warnings when storage full

### Code Quality
- [ ] No TypeScript errors
- [ ] Console logs for debugging
- [ ] Code commented where complex
- [ ] Types defined properly

### Testing
- [ ] Manual tests passed
- [ ] Feature unlocking works
- [ ] Storage system functional
- [ ] UI updates correctly

### Documentation
- [ ] CHECKLIST.md updated
- [ ] Commit with clear message
- [ ] Notes on any issues

---

## 🐛 Common Issues & Solutions

### Issue: Features Always Unlocked

**Symptom**: Features available even without research

**Debug**:
```javascript
useResearchStore.getState().hasFeature('storage_system')
useResearchStore.getState().completed // Check completed techs
```

**Solution**: Verify feature checking logic in `hasFeature()` method

---

### Issue: Storage Not Enforced

**Symptom**: Resources exceed capacity

**Debug**:
```javascript
useResourceStore.getState().hasStorageFeature() // Should be true after unlock
useResourceStore.getState().canAddResource('food', 100) // Test limit checking
```

**Solution**: Ensure `addResource()` calls `canAddResource()` check

---

### Issue: UI Not Updating

**Symptom**: Feature badges don't update after research

**Debug**: Check if component subscribed to research store

**Solution**: Use `useResearchStore(state => state.hasFeature(featureId))` pattern

---

## 🎯 Success Criteria

Day 3 complete when:
- ✅ Feature flag system working
- ✅ Storage system unlockable via research
- ✅ Storage limits enforced when unlocked
- ✅ UI shows feature locked/unlocked state
- ✅ Multiple features can be unlocked
- ✅ Features properly gated by research
- ✅ No TypeScript errors
- ✅ Clean console (no errors)

---

## 📚 References

**Files Modified**:
- `src/store/researchStore.ts` - Feature checking
- `src/store/resourceStore.ts` - Storage limits
- `src/types/features.ts` - Feature definitions
- `src/config/technologies.ts` - Feature unlocks
- `src/components/research/FeatureBadge.tsx` - New component
- `src/components/research/UnlockedFeatures.tsx` - New component
- `src/components/resources/ResourceDisplay.tsx` - Storage UI

**Next Day Preview**: Day 4 - Research UI Improvements

---

**Time to build feature gates!** 🚪🔒
