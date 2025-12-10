# 📅 Phase 3 - Day 1: Research Effects Foundation

**Goal**: Make research bonuses actually apply to gameplay  
**Estimated Time**: 8 hours  
**Priority**: 🔴 Critical

---

## 🎯 Objectives

By end of day:
- ✅ Research bonuses applied correctly to production
- ✅ Comprehensive logging for debugging
- ✅ Bonus visualization in UI
- ✅ Test case: Agriculture I increases wheat by 10%

---

## 📋 Pre-Flight Checklist

Before starting:
- [ ] Sprint 2 completed (Firebase, Settings)
- [ ] `npm run dev` works without errors
- [ ] Current research store exists at `src/store/researchStore.ts`
- [ ] Technologies config exists at `src/config/technologies.ts`
- [ ] Production utils exists at `src/utils/productionUtils.ts`

---

## 🔨 Implementation Tasks

### Task 1: Audit Current Implementation (1 hour)

#### 1.1 Review Research Store

Read and understand:
```typescript
// src/store/researchStore.ts
// Key functions:
- getTechBonuses(): Record<ResourceType, number>
- startResearch(techId: string)
- completeResearch(techId: string)
```

#### 1.2 Review Production Calculation

Read and understand:
```typescript
// src/utils/productionUtils.ts
// Key functions:
- calculateEfficiency(villager, building, resourceType)
- calculateProduction(building, efficiency, deltaTime)
```

#### 1.3 Identify the Bug

Current issue (from ISSUE_009):
```typescript
// In calculateEfficiency:
if (resourceType) {
    const techBonuses = useResearchStore.getState().getTechBonuses();
    const researchBonus = techBonuses[resourceType] || 0;
    efficiency *= (1 + researchBonus); // This IS called...
}
```

**Problem**: The bonus application is correct, but:
1. Not called consistently everywhere
2. No visibility into when/how it's applied
3. No UI feedback showing the bonus

#### Deliverable
- [ ] Document current implementation state
- [ ] Identify all places production is calculated
- [ ] Note missing bonus applications

---

### Task 2: Create Research Effects Utility (2 hours)

#### 2.1 Create New File

Create `src/utils/researchEffects.ts`:

```typescript
import { useResearchStore } from '../store/researchStore';
import type { ResourceType } from '../types/resources';
import type { TechEffect } from '../types/research';

/**
 * Centralized research effect application
 */

/**
 * Get all active production bonuses
 * @returns Map of resource type to bonus multiplier (e.g., 0.1 = +10%)
 */
export function getProductionBonuses(): Record<ResourceType, number> {
  return useResearchStore.getState().getTechBonuses();
}

/**
 * Apply research bonuses to a production value
 * @param baseProduction - Base production before bonuses
 * @param resourceType - Type of resource being produced
 * @returns Final production with all bonuses applied
 * @example
 * // With +10% wheat bonus:
 * applyProductionBonus(10, 'wheat') // Returns 11
 */
export function applyProductionBonus(
  baseProduction: number,
  resourceType: ResourceType
): number {
  const bonuses = getProductionBonuses();
  const bonus = bonuses[resourceType] || 0;
  
  const finalProduction = baseProduction * (1 + bonus);
  
  // Logging for debugging
  if (bonus > 0) {
    console.log(
      `🔬 Research Bonus Applied:`,
      `${resourceType} | Base: ${baseProduction.toFixed(2)} | ` +
      `Bonus: +${(bonus * 100).toFixed(0)}% | ` +
      `Final: ${finalProduction.toFixed(2)}`
    );
  }
  
  return finalProduction;
}

/**
 * Get a formatted description of active bonuses for a resource
 * @param resourceType - Type of resource
 * @returns Human-readable bonus description or null
 * @example
 * getBonusDescription('wheat') // Returns "+10% from Agriculture I"
 */
export function getBonusDescription(resourceType: ResourceType): string | null {
  const bonuses = getProductionBonuses();
  const bonus = bonuses[resourceType];
  
  if (!bonus || bonus === 0) return null;
  
  // Find which tech provides this bonus
  const unlockedTechs = useResearchStore.getState().unlockedTechs;
  const allTechs = useResearchStore.getState().getTechnologies?.() || [];
  
  const providingTechs = allTechs
    .filter(tech => unlockedTechs.includes(tech.id))
    .filter(tech => 
      tech.effects.some(effect => 
        effect.type === 'production_bonus' && 
        effect.resource === resourceType
      )
    );
  
  if (providingTechs.length === 0) return null;
  
  const techNames = providingTechs.map(t => t.name).join(', ');
  return `+${(bonus * 100).toFixed(0)}% from ${techNames}`;
}

/**
 * Calculate total bonus multiplier for display
 * @param resourceType - Type of resource
 * @returns Multiplier (1.0 = no bonus, 1.1 = +10%)
 */
export function getTotalBonusMultiplier(resourceType: ResourceType): number {
  const bonuses = getProductionBonuses();
  const bonus = bonuses[resourceType] || 0;
  return 1 + bonus;
}
```

#### 2.2 Add TypeScript Type

If not exists, add to `src/types/research.ts`:

```typescript
export type TechEffect = 
  | { type: 'production_bonus'; resource: ResourceType; value: number }
  | { type: 'unlock_building'; buildingId: string }
  | { type: 'unlock_feature'; feature: string };
```

#### Deliverable
- [ ] `researchEffects.ts` created
- [ ] All functions documented
- [ ] Type safety ensured
- [ ] No TypeScript errors

---

### Task 3: Update Production Calculation (2 hours)

#### 3.1 Update `productionUtils.ts`

Enhance `calculateEfficiency`:

```typescript
import { applyProductionBonus, getBonusDescription } from './researchEffects';

export function calculateEfficiency(
  villager: Villager,
  building: Building,
  resourceType?: ResourceType
): number {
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
  
  // ⭐ IMPORTANT: Research bonuses
  // NOTE: This is applied separately in calculateProduction
  // to avoid double-application. We return efficiency WITHOUT
  // research bonus here.
  
  return efficiency;
}

/**
 * Calculate actual production amount
 * Now includes research bonus application
 */
export function calculateProduction(
  building: Building,
  efficiency: number,
  deltaTime: number,
  resourceType: ResourceType
): number {
  const definition = getBuildingDefinition(building.type);
  const levelStats = definition.levels[building.level];
  
  if (!levelStats.production) return 0;
  
  // Base production (items per hour)
  const baseRate = levelStats.production.amount;
  
  // Apply efficiency
  const efficiencyModified = baseRate * efficiency;
  
  // Apply time delta
  const timeModified = efficiencyModified * (deltaTime / 3600);
  
  // ⭐ Apply research bonuses
  const finalProduction = applyProductionBonus(timeModified, resourceType);
  
  return finalProduction;
}
```

#### 3.2 Update Building Store

Find where `calculateProduction` is called and ensure `resourceType` is passed:

```typescript
// In src/store/buildingStore.ts - processProduction
const resourceType = getProducedResource(building) as ResourceType;

if (resourceType && canProduce(building, villager, currentActivity)) {
  const efficiency = calculateEfficiency(villager, building, resourceType);
  
  // Pass resourceType to get research bonuses
  const actualProduction = calculateProduction(
    building,
    efficiency,
    deltaTime,
    resourceType // ⭐ Make sure this is passed!
  );
  
  if (actualProduction > 0) {
    resourceStore.addResource(resourceType, actualProduction);
    console.log(`✅ Produced ${actualProduction.toFixed(2)} ${resourceType}`);
  }
}
```

#### Deliverable
- [ ] Production calculation updated
- [ ] Research bonuses apply correctly
- [ ] Logging shows bonus application
- [ ] No TypeScript errors

---

### Task 4: Add UI Visualization (2 hours)

#### 4.1 Update Building Info Panel

Modify `src/components/building/BuildingInfoPanel.tsx`:

```typescript
import { getBonusDescription, getTotalBonusMultiplier } from '../../utils/researchEffects';
import { getProducedResource } from '../../utils/productionUtils';

export function BuildingInfoPanel({ building, onClose }: Props) {
  const definition = getBuildingDefinition(building.type);
  const levelStats = definition.levels[building.level];
  
  const resourceType = getProducedResource(building) as ResourceType;
  const bonusDescription = resourceType ? getBonusDescription(resourceType) : null;
  const bonusMultiplier = resourceType ? getTotalBonusMultiplier(resourceType) : 1;
  
  return (
    <div className="building-info-panel">
      {/* Existing building info */}
      
      {/* Production Section */}
      {levelStats.production && (
        <div className="production-section">
          <h4>📊 Production</h4>
          
          <div className="production-details">
            <div className="production-item">
              <span>Base Rate:</span>
              <span>{levelStats.production.amount}/hour</span>
            </div>
            
            {bonusDescription && (
              <div className="production-item research-bonus">
                <span>🔬 Research Bonus:</span>
                <span className="text-green-400">{bonusDescription}</span>
              </div>
            )}
            
            {bonusMultiplier > 1 && (
              <div className="production-item total">
                <span className="font-bold">Actual Rate:</span>
                <span className="font-bold text-green-400">
                  {(levelStats.production.amount * bonusMultiplier).toFixed(1)}/hour
                </span>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Rest of panel */}
    </div>
  );
}
```

#### 4.2 Add Styling

Add to CSS or Tailwind classes:

```css
.research-bonus {
  background-color: rgba(34, 197, 94, 0.1);
  padding: 0.5rem;
  border-radius: 0.375rem;
  border-left: 3px solid #22c55e;
}

.production-item {
  display: flex;
  justify-content: space-between;
  padding: 0.25rem 0;
}

.production-item.total {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
```

#### Deliverable
- [ ] Building panel shows bonuses
- [ ] Bonus highlighted visually
- [ ] Actual production rate displayed
- [ ] Styling matches game theme

---

### Task 5: Testing & Validation (1 hour)

#### 5.1 Manual Test Procedure

**Test Setup**:
1. Start new game or load existing save
2. Build wheat farm (level 1)
3. Assign villager to wheat farm
4. Note current wheat production rate

**Test Execution**:
1. Open research panel
2. Start "Agriculture I" research (if exists)
3. Wait for completion (or fast-forward time in dev mode)
4. Check console logs for bonus application
5. Open wheat farm building panel
6. Verify bonus is shown in UI
7. Verify actual production increased by 10%

**Expected Results**:
```
✅ Console shows: "🔬 Research Bonus Applied: wheat | Base: 1.00 | Bonus: +10% | Final: 1.10"
✅ Building panel shows: "+10% from Agriculture I"
✅ Actual production: 5.5/hour (instead of 5.0/hour base)
✅ Resources accumulate 10% faster
```

#### 5.2 Test Different Resources

Test bonuses for:
- [ ] Wheat (Agriculture I: +10%)
- [ ] Wood (Forestry I: +15%)
- [ ] Stone (Mining I: +10%)

#### 5.3 Test Multiple Bonuses

If implementing bonus stacking:
- [ ] Research two techs affecting same resource
- [ ] Verify bonuses add correctly (e.g., +10% + +5% = +15%)
- [ ] OR verify bonuses multiply correctly (1.1 * 1.05 = 1.155)

**Document decision**: How do multiple bonuses stack?

#### Deliverable
- [ ] All tests passing
- [ ] Screenshots of bonuses in action
- [ ] Any bugs documented
- [ ] Test report written

---

## 📊 Success Criteria

### Must Have ✅
- [ ] Research bonuses apply to production
- [ ] Console logs show bonus application
- [ ] Building UI shows active bonuses
- [ ] Agriculture I test case passes (+10% wheat)
- [ ] No TypeScript errors
- [ ] No console errors (except expected logs)

### Nice to Have 🌟
- [ ] Multiple bonus stacking works
- [ ] Tooltips on bonus descriptions
- [ ] Color-coding for bonus amounts
- [ ] Animation when bonus applies

---

## 🐛 Common Issues & Solutions

### Issue 1: Bonus Not Applying

**Symptom**: Console shows production but no bonus message

**Debug Steps**:
1. Check `getTechBonuses()` returns non-empty object
2. Verify resource type matches tech definition exactly
3. Ensure research is marked as completed in store
4. Check `calculateProduction` receives correct parameters

**Solution**: Add breakpoint in `applyProductionBonus`, verify parameters

---

### Issue 2: Bonus Applied Twice

**Symptom**: Production too high (e.g., +21% instead of +10%)

**Debug Steps**:
1. Search codebase for all `applyProductionBonus` calls
2. Ensure it's only called once per production calculation
3. Check if efficiency calculation already includes bonus

**Solution**: Remove duplicate bonus application, keep centralized

---

### Issue 3: Wrong Bonus Amount

**Symptom**: Shows +10% but production only increased by 5%

**Debug Steps**:
1. Verify tech definition has correct `value` (0.1 for 10%)
2. Check calculation: `base * (1 + 0.1)` should be correct
3. Verify base production value is correct

**Solution**: Fix tech definition or calculation formula

---

## 📝 Documentation Requirements

### Code Comments

Add to each new function:
```typescript
/**
 * [Clear description of what it does]
 * @param [parameter] - [what it represents]
 * @returns [what it returns]
 * @example
 * // [usage example]
 */
```

### Commit Messages

Use conventional commits:
```
feat(research): implement production bonus application

- Created researchEffects.ts utility
- Updated productionUtils to apply bonuses
- Added bonus visualization in building panel
- Added comprehensive logging

Closes ISSUE_009 (partially)
```

### Progress Report

At end of day, document:
- What was completed
- What works
- What doesn't work
- What's left for tomorrow

---

## 🔄 End-of-Day Checklist

Before committing:
- [ ] Code compiles without errors
- [ ] Manual testing completed
- [ ] Console logs reviewed (no errors)
- [ ] Code formatted (`npm run format` if available)
- [ ] Git commit with good message
- [ ] Push to feature branch

Before going home:
- [ ] Update progress in project management tool
- [ ] Document any blockers for tomorrow
- [ ] Review tomorrow's tasks (Day 2: Building Unlocks)

---

## 🚀 Next Steps

**Tomorrow (Day 2)**: Building Unlock System
- Use research to gate advanced buildings
- Visual indicators for locked buildings
- "Requires: X" tooltips

**Preparation**: Review `src/config/buildings.ts` to understand building definitions

---

**Good luck! You've got this! 💪**

Remember: Take breaks, test frequently, and ask for help if stuck!
