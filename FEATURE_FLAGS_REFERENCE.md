# 🚩 Feature Flags System - Quick Reference

**Purpose**: Progressive complexity introduction via research-unlocked features  
**Implementation Date**: November 21, 2025  
**Status**: ✅ Fully Implemented

---

## 🎯 Quick Start

### Check if Feature is Unlocked
```typescript
import { useResearchStore } from './store/researchStore';

// In a component
const hasStorage = useResearchStore(state => state.hasFeature('storage_system'));

// Outside component (in utility function)
const hasStorage = useResearchStore.getState().hasFeature('storage_system');
```

### Get All Unlocked Features
```typescript
const unlockedFeatures = useResearchStore(state => state.getUnlockedFeatures());
// Returns: ['storage_system', 'resource_storage', ...]
```

---

## 📚 Available Features

### 1. `storage_system` - Storage Capacity Management
**Unlocked By**: "Système de Stockage" technology (Tier 1)  
**Effect**: Enables resource storage limits and capacity management  
**Implementation**: `resourceStore.ts` - conditional enforcement

**Usage Example**:
```typescript
// Check if storage system is active
const hasStorageFeature = useResourceStore(state => state.hasStorageFeature());

if (hasStorageFeature) {
  // Storage limits enforced
  const remaining = useResourceStore.getState().getStorageRemaining('wheat');
  console.log(`Wheat storage: ${remaining} remaining`);
} else {
  // Unlimited storage
  console.log('Storage system not yet unlocked');
}
```

**User Impact**:
- Before unlock: Unlimited resource storage
- After unlock: Must manage storage capacity
- Visual: Resource bars turn purple
- Warning: Red bar + tooltip when full

---

### 2. `resource_storage` - Enhanced Storage Buildings
**Unlocked By**: "Système de Stockage" technology (Tier 1)  
**Effect**: Unlocks advanced storage building types  
**Implementation**: Future - currently just flag

**Planned Usage**:
```typescript
// Check if storage buildings available
const hasStorageBuildings = useResearchStore.getState().hasFeature('resource_storage');

if (hasStorageBuildings) {
  // Show warehouse, silo, etc. in build menu
}
```

**User Impact**:
- Unlocks warehouse building type
- Unlocks silo for grain storage
- Unlocks storage upgrades

---

### 3. `building_efficiency` - Construction Improvements
**Unlocked By**: "Techniques de Construction" technology (Tier 2)  
**Effect**: Reduces construction time by 15%  
**Implementation**: Technology effect `reduce_construction_time`

**Usage Example**:
```typescript
// Check if efficiency unlocked
const hasEfficiency = useResearchStore.getState().hasFeature('building_efficiency');

if (hasEfficiency) {
  // Show efficiency stats in building panel
  // Apply construction time reduction
}
```

**User Impact**:
- Buildings construct 15% faster
- Visual indicator in building panel
- Productivity boost

---

### 4. `advanced_production` - Advanced Mechanics
**Unlocked By**: "Outils Avancés" technology (Tier 3)  
**Effect**: Unlocks complex transformation buildings  
**Implementation**: Future - currently just flag

**Planned Usage**:
```typescript
// Check if advanced production available
const hasAdvanced = useResearchStore.getState().hasFeature('advanced_production');

if (hasAdvanced) {
  // Unlock multi-step production chains
  // Show advanced buildings (forge, workshop, etc.)
}
```

**User Impact**:
- Unlocks forge (iron tools)
- Unlocks workshop (complex items)
- Unlocks multi-input buildings

---

### 5. `resource_trading` - Trade System
**Unlocked By**: Future technology (not yet implemented)  
**Effect**: Enables resource trading with other villages  
**Implementation**: Phase 4+ feature

**Planned Usage**:
```typescript
// Check if trading available
const hasTrading = useResearchStore.getState().hasFeature('resource_trading');

if (hasTrading) {
  // Show market building in build menu
  // Enable trade interface
}
```

**User Impact**:
- Unlocks market building
- Trade resources with NPCs
- Set trade routes

---

### 6. `automation` - Auto-Assignment
**Unlocked By**: "Organisation" technology (Tier 3)  
**Effect**: Enables automatic villager job assignment  
**Implementation**: Future - currently just flag

**Planned Usage**:
```typescript
// Check if automation available
const hasAutomation = useResearchStore.getState().hasFeature('automation');

if (hasAutomation) {
  // Show "Auto-Assign" button
  // Enable smart scheduling
}
```

**User Impact**:
- Auto-assign villagers to jobs
- Smart schedule optimization
- Reduce micromanagement

---

## 🔧 Implementation Patterns

### Pattern 1: Conditional Rendering
```typescript
const MyComponent = () => {
  const hasFeature = useResearchStore(state => state.hasFeature('storage_system'));
  
  return (
    <div>
      {hasFeature && (
        <StorageIndicator />
      )}
    </div>
  );
};
```

### Pattern 2: Conditional Logic
```typescript
const processProduction = () => {
  let amount = baseAmount;
  
  // Apply efficiency bonus if unlocked
  if (useResearchStore.getState().hasFeature('building_efficiency')) {
    amount *= 1.15;
  }
  
  return amount;
};
```

### Pattern 3: UI State Changes
```typescript
const ResourceCard = ({ resource }: Props) => {
  const hasStorage = useResearchStore(state => state.hasFeature('storage_system'));
  
  // Change UI based on feature
  const barColor = hasStorage ? 'purple' : 'blue';
  const showCapacity = hasStorage;
  
  return (
    <div className={`progress-bar bg-${barColor}-500`}>
      {showCapacity && <CapacityLabel />}
    </div>
  );
};
```

### Pattern 4: Feature-Gated Actions
```typescript
const handleAddResource = (type: ResourceType, amount: number) => {
  const hasStorage = useResourceStore.getState().hasStorageFeature();
  
  if (hasStorage) {
    // Check capacity before adding
    if (!useResourceStore.getState().canAddResource(type, amount)) {
      showWarning('Storage full!');
      return;
    }
  }
  
  // Add resource
  useResourceStore.getState().addResource(type, amount);
};
```

---

## 🏗️ Technology → Feature Mapping

| Technology | Tier | Cost | Duration | Features Unlocked |
|-----------|------|------|----------|-------------------|
| Système de Stockage | 1 | 100 wood, 50 stone | 60s | `storage_system`<br>`resource_storage` |
| Techniques de Construction | 2 | 150 wood, 100 stone | 90s | `building_efficiency` |
| Outils Avancés | 3 | 200 wood, 150 stone, 50 iron | 120s | `advanced_production` |
| Organisation | 3 | 100 wheat, 100 wood, 100 stone, 100 gold | 180s | `automation` |

---

## 🧪 Testing Feature Flags

### Browser Console Tests
```javascript
// Get research store
const research = window.__ZUSTAND_DEVTOOLS__.useResearchStore.getState();

// Check if feature unlocked
research.hasFeature('storage_system'); // false (before research)

// Research storage tech
research.startResearch('storage');

// Wait 60 seconds...

// Check again
research.hasFeature('storage_system'); // true (after research)

// Get all unlocked features
research.getUnlockedFeatures(); 
// Returns: ['storage_system', 'resource_storage']
```

### Manual Testing Checklist
1. ✅ Start game (feature not unlocked)
2. ✅ Check UI shows unlimited storage (∞)
3. ✅ Research storage technology
4. ✅ Verify feature flag activates automatically
5. ✅ Check UI updates (purple bars)
6. ✅ Fill storage to capacity
7. ✅ Verify warnings appear
8. ✅ Save/reload - verify persistence

---

## 📝 Adding New Features

### Step 1: Define Feature Type
```typescript
// src/types/features.ts
export type FeatureId = 
  | 'existing_features...'
  | 'new_feature_name'; // Add here

export const FEATURES: Record<FeatureId, FeatureDefinition> = {
  // ... existing features
  new_feature_name: {
    id: 'new_feature_name',
    name: 'New Feature',
    description: 'Description of what it does',
    category: 'production', // or 'storage', 'trading', 'automation'
  },
};
```

### Step 2: Add Technology to Unlock It
```typescript
// src/config/technologies.ts
{
  id: 'new_technology',
  name: 'New Technology',
  description: 'Unlocks new feature',
  cost: [{ resource: 'wood', amount: 100 }],
  duration: 60,
  prerequisites: ['some_other_tech'],
  effects: [
    { type: 'unlock_feature', feature: 'new_feature_name' } // Reference feature
  ],
  tier: 2
}
```

### Step 3: Implement Feature Logic
```typescript
// In your component or utility
const hasNewFeature = useResearchStore(state => state.hasFeature('new_feature_name'));

if (hasNewFeature) {
  // Your feature logic here
}
```

### Step 4: Update UI
```typescript
// Show feature-specific UI elements
{hasNewFeature && (
  <NewFeatureComponent />
)}
```

---

## ⚠️ Common Pitfalls

### ❌ Don't: Check completed research directly
```typescript
// BAD
const isUnlocked = unlockedTechs.includes('storage');
```

### ✅ Do: Use hasFeature method
```typescript
// GOOD
const isUnlocked = hasFeature('storage_system');
```

**Reason**: Technologies can unlock multiple features, and features can be unlocked by multiple technologies. Always check the feature, not the tech.

---

### ❌ Don't: Hardcode feature checks everywhere
```typescript
// BAD - scattered throughout codebase
if (hasFeature('storage_system')) { /* ... */ }
if (hasFeature('storage_system')) { /* ... */ }
if (hasFeature('storage_system')) { /* ... */ }
```

### ✅ Do: Centralize feature logic
```typescript
// GOOD - centralized in one place
// src/store/resourceStore.ts
hasStorageFeature: () => {
  return useResearchStore.getState().hasFeature('storage_system');
}

// Usage elsewhere
if (state.hasStorageFeature()) { /* ... */ }
```

**Reason**: Easier to maintain, test, and modify feature behavior.

---

### ❌ Don't: Forget to handle pre-unlock state
```typescript
// BAD - assumes feature always unlocked
const capacity = storageCapacity[resource]; // May be undefined!
```

### ✅ Do: Handle both states gracefully
```typescript
// GOOD - defensive programming
const capacity = hasStorageFeature 
  ? storageCapacity[resource] 
  : Infinity; // Fallback for pre-unlock
```

**Reason**: Game should work before AND after feature unlock.

---

## 🎯 Best Practices

1. **Always check features, not technologies**
   - Features are the abstraction layer
   - Technologies are the unlock mechanism

2. **Centralize feature-specific logic**
   - Create dedicated methods (e.g., `hasStorageFeature()`)
   - Don't scatter `hasFeature()` calls everywhere

3. **Handle pre-unlock state gracefully**
   - Game should work without features
   - Features add complexity progressively

4. **Provide clear UI feedback**
   - Visual changes when features unlock
   - Tooltips explain new mechanics
   - Animations celebrate unlocks

5. **Test both states thoroughly**
   - Before unlock: Basic functionality works
   - After unlock: New feature works
   - Edge cases: What if storage full?

---

## 📚 Related Documentation

- `DAY_03_IMPLEMENTATION_SUMMARY.md` - Full implementation details
- `STORAGE_TEST_PLAN.md` - Manual testing procedures
- `action-plan/phase3/DAY_03_feature_flags.md` - Original specification
- `src/types/features.ts` - Feature type definitions
- `src/store/researchStore.ts` - Feature checking implementation

---

**Last Updated**: November 21, 2025  
**Maintained By**: Development Team  
**Status**: ✅ Production Ready
