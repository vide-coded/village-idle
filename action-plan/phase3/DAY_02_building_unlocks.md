# 📅 Phase 3 - Day 2: Building Unlock System

**Goal**: Gate advanced buildings behind research to create meaningful progression  
**Estimated Time**: 8 hours  
**Priority**: 🔴 Critical

---

## 🎯 Objectives

By end of day:
- ✅ Buildings correctly gated behind research requirements
- ✅ Build menu filters locked buildings appropriately
- ✅ Visual indicators for locked buildings
- ✅ Clear "Requires: X" messaging in UI
- ✅ Test case: Bakery locked until "Milling Tech" researched

---

## 📋 Pre-Flight Checklist

Before starting:
- [ ] Day 1 completed (Research effects working)
- [ ] `npm run dev` works without errors
- [ ] Research store has `getUnlockedBuildings()` function
- [ ] Building config at `src/config/buildings.ts` exists
- [ ] `BuildMenu.tsx` component accessible at `src/components/building/BuildMenu.tsx`

---

## 🔨 Implementation Tasks

### Task 1: Analyze Current Architecture (30 minutes)

#### 1.1 Review Existing Code

**Files to understand**:

```typescript
// src/config/buildings.ts
export const BUILDING_RESEARCH_REQUIREMENTS: Record<BuildingType, string | null> = {
  // null = always available
  wheat_farm: null,
  forest: null,
  stone_mine: null,
  well: null,
  house_small: null,
  warehouse: null,
  
  // Research required
  bakery: 'milling_tech',
  sawmill: 'woodworking',
  house_medium: 'masonry',
  
  silo: null,
  plaza: null,
};
```

**Key observations**:
1. Building requirements already defined in config ✅
2. Requirements map building ID → tech ID
3. `null` = always available from start
4. Three buildings currently gated: bakery, sawmill, house_medium

#### 1.2 Review Research Store API

```typescript
// src/store/researchStore.ts
interface ResearchStore {
  getUnlockedBuildings: () => string[]; // Returns array of unlocked building IDs
  isUnlocked: (techId: string) => boolean; // Check if tech is unlocked
}
```

**Key API methods**:
- `getUnlockedBuildings()`: Returns building IDs unlocked by completed research
- `isUnlocked(techId)`: Checks if specific tech is completed

#### 1.3 Understand Build Menu Structure

```typescript
// src/components/building/BuildMenu.tsx
export const BuildMenu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BuildingCategory>('production');
  const buildings = getBuildingsByCategory(selectedCategory);
  
  // Currently shows ALL buildings in category
  // We need to filter based on research requirements
}
```

**Current flow**:
1. User selects category (production, transformation, etc.)
2. All buildings in category displayed
3. Affordability checked (resources available)
4. No research requirement checking ❌

#### Deliverable
- [ ] Document current architecture
- [ ] Identify exact integration points
- [ ] List files to modify

---

### Task 2: Create Building Requirements Utility (1.5 hours)

#### 2.1 Create New Utility File

Create `src/utils/buildingRequirements.ts`:

```typescript
import { useResearchStore } from '../store/researchStore';
import { BUILDING_RESEARCH_REQUIREMENTS } from '../config/buildings';
import type { BuildingType } from '../config/buildings';

/**
 * Building unlock and requirement checking utilities
 */

/**
 * Check if a building is unlocked (available to build)
 * @param buildingId - The building type to check
 * @returns true if building is unlocked and can be built
 * 
 * @example
 * isBuildingUnlocked('wheat_farm') // true (no requirements)
 * isBuildingUnlocked('bakery') // true only if 'milling_tech' researched
 */
export function isBuildingUnlocked(buildingId: BuildingType): boolean {
  const requirement = BUILDING_RESEARCH_REQUIREMENTS[buildingId];
  
  // No requirement = always unlocked
  if (requirement === null) {
    return true;
  }
  
  // Check if required tech is unlocked
  const researchStore = useResearchStore.getState();
  return researchStore.isUnlocked(requirement);
}

/**
 * Get the tech requirement for a building
 * @param buildingId - The building type
 * @returns Tech ID required to unlock, or null if no requirement
 * 
 * @example
 * getBuildingRequirement('bakery') // 'milling_tech'
 * getBuildingRequirement('wheat_farm') // null
 */
export function getBuildingRequirement(buildingId: BuildingType): string | null {
  return BUILDING_RESEARCH_REQUIREMENTS[buildingId];
}

/**
 * Get human-readable tech name for a building requirement
 * @param buildingId - The building type
 * @returns Tech name or null if no requirement
 * 
 * @example
 * getRequirementName('bakery') // 'Techniques de Meunerie'
 * getRequirementName('wheat_farm') // null
 */
export function getRequirementName(buildingId: BuildingType): string | null {
  const requirement = BUILDING_RESEARCH_REQUIREMENTS[buildingId];
  
  if (requirement === null) {
    return null;
  }
  
  // Lazy import to avoid circular dependencies
  const { getTechnologyById } = require('../config/technologies');
  const tech = getTechnologyById(requirement);
  
  return tech?.name || requirement;
}

/**
 * Filter buildings by unlock status
 * @param buildings - Array of building definitions
 * @param showLocked - If true, includes locked buildings in result
 * @returns Filtered array of buildings
 * 
 * @example
 * const unlocked = filterBuildingsByUnlock(allBuildings, false)
 * const all = filterBuildingsByUnlock(allBuildings, true)
 */
export function filterBuildingsByUnlock<T extends { id: BuildingType }>(
  buildings: T[],
  showLocked: boolean = false
): T[] {
  if (showLocked) {
    return buildings;
  }
  
  return buildings.filter(building => isBuildingUnlocked(building.id));
}

/**
 * Get all unlocked buildings from a list
 * @param buildings - Array of building definitions
 * @returns Array of unlocked buildings only
 */
export function getUnlockedBuildings<T extends { id: BuildingType }>(buildings: T[]): T[] {
  return filterBuildingsByUnlock(buildings, false);
}

/**
 * Get all locked buildings from a list
 * @param buildings - Array of building definitions
 * @returns Array of locked buildings only
 */
export function getLockedBuildings<T extends { id: BuildingType }>(buildings: T[]): T[] {
  return buildings.filter(building => !isBuildingUnlocked(building.id));
}

/**
 * Check if a building can be built (unlocked AND resources available)
 * @param buildingId - The building type
 * @param resources - Current resource inventory
 * @param buildingLevel - The level to build (default 1)
 * @returns Object with canBuild flag and reason if false
 */
export function canBuildBuilding(
  buildingId: BuildingType,
  resources: Record<string, number>,
  buildingLevel: number = 1
): { canBuild: boolean; reason?: string } {
  // Check unlock requirement first
  if (!isBuildingUnlocked(buildingId)) {
    const requirement = getRequirementName(buildingId);
    return {
      canBuild: false,
      reason: requirement ? `Requires: ${requirement}` : 'Locked'
    };
  }
  
  // Check resources
  const { getBuildingCost } = require('../config/buildings');
  const cost = getBuildingCost(buildingId, buildingLevel);
  
  for (const { resource, amount } of cost) {
    if (resources[resource] < amount) {
      return {
        canBuild: false,
        reason: `Not enough ${resource}`
      };
    }
  }
  
  return { canBuild: true };
}
```

#### 2.2 Add TypeScript Type Safety

Ensure types are correct in `src/types/building.ts`:

```typescript
export interface BuildingUnlockStatus {
  isUnlocked: boolean;
  requirementTech?: string; // Tech ID required
  requirementName?: string; // Human-readable tech name
}
```

#### Deliverable
- [ ] `buildingRequirements.ts` created
- [ ] All functions documented with JSDoc
- [ ] TypeScript compiles without errors
- [ ] No circular dependency warnings

---

### Task 3: Update Build Menu with Filtering (2 hours)

#### 3.1 Modify BuildMenu Component

Update `src/components/building/BuildMenu.tsx`:

```typescript
import React, { useState } from 'react';
import { useBuildingStore } from '../../store/buildingStore';
import { useResourceStore } from '../../store/resourceStore';
import { useResearchStore } from '../../store/researchStore'; // ADD THIS
import type { BuildingCategory, BuildingDefinition } from '../../config/buildings';
import { getBuildingsByCategory, BUILDINGS } from '../../config/buildings';
import { 
  isBuildingUnlocked, 
  getBuildingRequirement, 
  getRequirementName 
} from '../../utils/buildingRequirements'; // ADD THIS
import './BuildMenu.css';

const CATEGORIES: { id: BuildingCategory; name: string; icon: string }[] = [
    { id: 'production', name: 'Production', icon: '🌾' },
    { id: 'transformation', name: 'Processing', icon: '⚙️' },
    { id: 'storage', name: 'Storage', icon: '📦' },
    { id: 'residential', name: 'Housing', icon: '🏠' },
    { id: 'social', name: 'Social', icon: '⛲' },
];

export const BuildMenu: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<BuildingCategory>('production');
    const [isOpen, setIsOpen] = useState(false);
    const [showLocked, setShowLocked] = useState(true); // NEW: Toggle for showing locked buildings
    
    const { setPlacementMode, placementMode } = useBuildingStore();
    const resources = useResourceStore((state) => state.inventory);
    const unlockedTechs = useResearchStore((state) => state.unlockedTechs); // NEW: Subscribe to research changes

    const allBuildings = getBuildingsByCategory(selectedCategory);
    
    // NEW: Filter buildings based on showLocked toggle
    const buildings = showLocked 
      ? allBuildings 
      : allBuildings.filter(b => isBuildingUnlocked(b.id));

    const canAfford = (building: BuildingDefinition): boolean => {
        const cost = building.levels[1].cost;
        return cost.every(({ resource, amount }) => resources[resource] >= amount);
    };
    
    // NEW: Check if building is unlocked
    const isUnlocked = (building: BuildingDefinition): boolean => {
        return isBuildingUnlocked(building.id);
    };

    const handleBuildingSelect = (building: BuildingDefinition) => {
        // NEW: Check unlock status before allowing selection
        if (!isUnlocked(building)) {
            return; // Don't allow selecting locked buildings
        }
        
        if (!canAfford(building)) {
            return;
        }
        
        setPlacementMode(true, building.id);
    };

    const handleCancelPlacement = () => {
        setPlacementMode(false);
    };

    return (
        <>
            {/* Toggle Button */}
            <button
                className={`build-menu-toggle ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                🏗️ Build
            </button>

            {/* Build Menu Panel */}
            {isOpen && (
                <div className="build-menu">
                    <div className="build-menu-header">
                        <h2>🏗️ Construction Menu</h2>
                        {/* NEW: Show locked toggle */}
                        <div className="build-menu-controls">
                            <label className="show-locked-toggle">
                                <input
                                    type="checkbox"
                                    checked={showLocked}
                                    onChange={(e) => setShowLocked(e.target.checked)}
                                />
                                <span>Show Locked</span>
                            </label>
                            <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
                        </div>
                    </div>

                    {/* Category Tabs */}
                    <div className="category-tabs">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                className={`category-tab ${selectedCategory === cat.id ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                <span className="category-icon">{cat.icon}</span>
                                <span className="category-name">{cat.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Building Grid */}
                    <div className="building-grid">
                        {buildings.map((building) => {
                            const affordable = canAfford(building);
                            const unlocked = isUnlocked(building);
                            const cost = building.levels[1].cost;
                            const requirement = getRequirementName(building.id);

                            return (
                                <div
                                    key={building.id}
                                    className={`building-card ${!unlocked ? 'locked' : ''} ${!affordable ? 'disabled' : ''} ${placementMode.buildingType === building.id ? 'selected' : ''}`}
                                    onClick={() => handleBuildingSelect(building)}
                                >
                                    {/* NEW: Lock overlay for locked buildings */}
                                    {!unlocked && (
                                        <div className="lock-overlay">
                                            <div className="lock-icon">🔒</div>
                                            <div className="lock-requirement">
                                                <span className="lock-label">Requires:</span>
                                                <span className="lock-tech">{requirement}</span>
                                            </div>
                                        </div>
                                    )}
                                    
                                    <div className="building-emoji">{building.emoji}</div>
                                    <div className="building-info">
                                        <h3>{building.name}</h3>
                                        <p className="building-description">{building.description}</p>

                                        {/* Stats */}
                                        <div className="building-stats">
                                            {building.levels[1].productionRate && (
                                                <div className="stat">
                                                    <span className="stat-icon">⚡</span>
                                                    <span>{building.levels[1].productionRate}/h</span>
                                                </div>
                                            )}
                                            {building.levels[1].storageCapacity && (
                                                <div className="stat">
                                                    <span className="stat-icon">📦</span>
                                                    <span>{building.levels[1].storageCapacity}</span>
                                                </div>
                                            )}
                                            {building.levels[1].residentCapacity && (
                                                <div className="stat">
                                                    <span className="stat-icon">👥</span>
                                                    <span>{building.levels[1].residentCapacity}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Cost */}
                                        <div className="building-cost">
                                            {cost.map(({ resource, amount }) => (
                                                <div
                                                    key={resource}
                                                    className={`cost-item ${resources[resource] >= amount ? 'affordable' : 'expensive'}`}
                                                >
                                                    <span className="resource-name">{resource}</span>
                                                    <span className="resource-amount">{amount}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    
                    {/* NEW: Empty state when no unlocked buildings */}
                    {!showLocked && buildings.length === 0 && (
                        <div className="no-buildings-message">
                            <p>🔒 No buildings available in this category yet.</p>
                            <p>Research new technologies to unlock more buildings!</p>
                        </div>
                    )}
                </div>
            )}

            {/* Placement Mode Indicator */}
            {placementMode.active && placementMode.buildingType && (
                <div className="placement-indicator">
                    <div className="placement-info">
                        <span className="placement-emoji">{BUILDINGS[placementMode.buildingType].emoji}</span>
                        <span className="placement-text">
                            Click on the grid to place {BUILDINGS[placementMode.buildingType].name}
                        </span>
                    </div>
                    <button className="cancel-placement" onClick={handleCancelPlacement}>
                        Cancel
                    </button>
                </div>
            )}
        </>
    );
};
```

#### Key Changes:
1. **Import research utilities** for checking unlock status
2. **Subscribe to research store** to re-render when research completes
3. **Add showLocked toggle** for better UX (show vs hide locked buildings)
4. **Filter buildings** based on unlock status when showLocked = false
5. **Add lock overlay** visual indicator for locked buildings
6. **Prevent interaction** with locked buildings (onClick does nothing)
7. **Show requirement** name in lock overlay
8. **Empty state** when no unlocked buildings in category

#### Deliverable
- [ ] BuildMenu.tsx updated with filtering logic
- [ ] Component compiles without errors
- [ ] TypeScript types correct

---

### Task 4: Add Visual Styling for Locked Buildings (1.5 hours)

#### 4.1 Update BuildMenu.css

Add to `src/components/building/BuildMenu.css`:

```css
/* ========== LOCKED BUILDING STYLES ========== */

/* Lock overlay */
.building-card.locked {
  position: relative;
  cursor: not-allowed;
  opacity: 0.7;
}

.building-card.locked::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 0.6) 0%,
    rgba(30, 30, 30, 0.8) 100%
  );
  border-radius: inherit;
  pointer-events: none;
  z-index: 1;
}

.lock-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  text-align: center;
  pointer-events: none;
}

.lock-icon {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5));
}

.lock-requirement {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  background: rgba(0, 0, 0, 0.8);
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(255, 193, 7, 0.5);
}

.lock-label {
  font-size: 0.75rem;
  color: #ffc107;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.lock-tech {
  font-size: 0.875rem;
  color: #ffffff;
  font-weight: 500;
}

/* Locked card hover state - prevent interaction */
.building-card.locked:hover {
  transform: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

/* Dim the content behind the lock overlay */
.building-card.locked .building-emoji,
.building-card.locked .building-info {
  filter: blur(2px) grayscale(50%);
}

/* ========== SHOW LOCKED TOGGLE ========== */

.build-menu-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.show-locked-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  user-select: none;
  font-size: 0.875rem;
  color: #e0e0e0;
  transition: color 0.2s;
}

.show-locked-toggle:hover {
  color: #ffffff;
}

.show-locked-toggle input[type="checkbox"] {
  cursor: pointer;
  width: 1rem;
  height: 1rem;
}

/* ========== NO BUILDINGS MESSAGE ========== */

.no-buildings-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  text-align: center;
  color: #9e9e9e;
}

.no-buildings-message p:first-child {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #bdbdbd;
}

.no-buildings-message p:last-child {
  font-size: 0.875rem;
  color: #757575;
}

/* ========== BUILDING CARD LOCKED STATE ========== */

/* Make the entire card visually distinct when locked */
.building-card.locked .building-cost {
  opacity: 0.5;
}

.building-card.locked .building-stats {
  opacity: 0.5;
}

/* Ensure lock overlay is always visible */
.building-card.locked .lock-overlay {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

/* ========== RESPONSIVE ADJUSTMENTS ========== */

@media (max-width: 768px) {
  .lock-icon {
    font-size: 2rem;
  }
  
  .lock-requirement {
    padding: 0.375rem 0.5rem;
  }
  
  .lock-label {
    font-size: 0.65rem;
  }
  
  .lock-tech {
    font-size: 0.75rem;
  }
}
```

#### 4.2 Color Scheme Guidelines

**Locked building visual design**:
- **Background**: Dark semi-transparent overlay (rgba(0, 0, 0, 0.6))
- **Lock icon**: 🔒 emoji at 2.5rem size with drop shadow
- **Requirement badge**: Dark background with gold border (#ffc107)
- **Content blur**: Apply blur(2px) + grayscale(50%) to content behind overlay
- **Cursor**: not-allowed to indicate non-interactive state

**Design principles**:
- Clear visual hierarchy (lock is most prominent)
- Requirement text readable and obvious
- Locked state unmistakable
- Doesn't break when card resized

#### Deliverable
- [ ] CSS styles added
- [ ] Locked buildings visually distinct
- [ ] Lock overlay centered and readable
- [ ] Responsive on mobile

---

### Task 5: Integration Testing (2 hours)

#### 5.1 Manual Test Procedure

**Test Setup**:
```
1. Start game with npm run dev
2. Ensure starting state:
   - No research completed
   - Have resources: 200 wheat, 200 wood, 200 stone
3. Open Build Menu
```

**Test Case 1: Base Buildings Always Available**
```
Steps:
1. Open Build Menu
2. Navigate to "Production" tab
3. Check visible buildings

Expected:
✅ Wheat Farm - unlocked, clickable
✅ Logging Camp - unlocked, clickable
✅ Stone Quarry - unlocked, clickable
✅ Well - unlocked, clickable

Status: PASS / FAIL
```

**Test Case 2: Advanced Buildings Locked Initially**
```
Steps:
1. Open Build Menu
2. Navigate to "Processing" tab
3. Check Bakery and Sawmill

Expected:
✅ Bakery - locked, shows "Requires: Techniques de Meunerie"
✅ Bakery - has lock icon overlay 🔒
✅ Bakery - cannot be clicked (cursor: not-allowed)
✅ Sawmill - locked, shows "Requires: Travail du Bois"

Status: PASS / FAIL
```

**Test Case 3: Building Unlocks After Research**
```
Steps:
1. Open Research panel
2. Start "Techniques de Meunerie" research
3. Wait for completion (or fast-forward in dev mode)
4. Open Build Menu → Processing tab

Expected:
✅ Bakery - NOW unlocked, no lock overlay
✅ Bakery - clickable, can enter placement mode
✅ Sawmill - still locked (woodworking not researched)

Status: PASS / FAIL
```

**Test Case 4: Show Locked Toggle**
```
Steps:
1. Open Build Menu → Processing tab
2. Uncheck "Show Locked" toggle
3. Check visible buildings

Expected:
✅ Locked buildings (Bakery, Sawmill) disappear from list
✅ Only unlocked buildings shown
✅ If no unlocked buildings, shows "No buildings available" message
4. Check "Show Locked" again
✅ Locked buildings reappear

Status: PASS / FAIL
```

**Test Case 5: Housing Unlock (Masonry)**
```
Steps:
1. Open Build Menu → Housing tab
2. Check houses before research

Expected:
✅ Small House - unlocked (always available)
✅ Medium House - locked, "Requires: Maçonnerie"

3. Complete "Maçonnerie" research
4. Return to Housing tab

Expected:
✅ Medium House - NOW unlocked

Status: PASS / FAIL
```

#### 5.2 Edge Case Testing

**Edge Case 1: Multiple Buildings Unlocked by Same Tech**
```
Scenario: One research unlocks multiple buildings
Tech: masonry
Effects: 
  - Unlocks house_medium
  - Gives +10% stone production

Test:
1. Complete masonry research
2. Check Build Menu → Housing
3. Verify Medium House unlocked

Expected: ✅ All effects applied correctly
Status: PASS / FAIL
```

**Edge Case 2: Research Completed While Build Menu Open**
```
Scenario: Research completes while player has menu open
Test:
1. Start research with short duration
2. Open Build Menu
3. Wait for research to complete
4. Check if locked buildings update immediately

Expected: ✅ UI updates reactively (Zustand subscription)
Status: PASS / FAIL
```

**Edge Case 3: Locked Building Click**
```
Scenario: Player tries to click locked building
Test:
1. Open Build Menu
2. Try to click locked Bakery

Expected:
✅ Nothing happens (no placement mode)
✅ No error in console
✅ Cursor shows "not-allowed"

Status: PASS / FAIL
```

#### 5.3 Console Log Verification

Expected console logs during testing:

```javascript
// When research completes
"✅ Research Complete: milling_tech (Techniques de Meunerie)"

// When building becomes available
// (BuildMenu component re-renders with new unlockedTechs state)

// When attempting to place locked building
// (No logs - onClick prevented)
```

#### Deliverable
- [ ] All test cases pass
- [ ] Edge cases handled correctly
- [ ] No console errors
- [ ] Screenshots of locked vs unlocked states

---

### Task 6: Add Tooltips for Better UX (1 hour - Optional Enhancement)

#### 6.1 Create Tooltip Component (If Time Allows)

**Optional enhancement**: Add rich tooltips showing tech tree path

Create `src/components/ui/Tooltip.tsx`:

```typescript
import React, { useState, useRef, useEffect } from 'react';
import './Tooltip.css';

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export const Tooltip: React.FC<TooltipProps> = ({ 
  content, 
  children, 
  position = 'top' 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = (e: React.MouseEvent) => {
    setIsVisible(true);
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: rect.left + rect.width / 2,
      y: rect.top
    });
  };

  const handleMouseLeave = () => {
    setIsVisible(false);
  };

  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="tooltip-trigger"
      >
        {children}
      </div>
      
      {isVisible && (
        <div 
          className={`tooltip tooltip-${position}`}
          style={{
            left: coords.x,
            top: coords.y
          }}
        >
          {content}
        </div>
      )}
    </>
  );
};
```

#### 6.2 Integrate Tooltip into BuildMenu

```typescript
// In BuildMenu.tsx, wrap locked building cards
import { Tooltip } from '../ui/Tooltip';

// In the building card render:
{!unlocked ? (
  <Tooltip
    content={
      <div className="unlock-tooltip">
        <p><strong>Requires Research:</strong></p>
        <p>{requirement}</p>
        <p className="tooltip-hint">
          Complete this research to unlock building
        </p>
      </div>
    }
    position="top"
  >
    <div className="lock-overlay">
      {/* existing overlay content */}
    </div>
  </Tooltip>
) : null}
```

#### Deliverable (Optional)
- [ ] Tooltip component created
- [ ] Integrated into locked building cards
- [ ] Styled to match game theme
- [ ] Works on hover

---

## 📊 Success Criteria

### Must Have ✅
- [ ] Buildings correctly gated behind research
- [ ] Build menu filters locked buildings (with toggle)
- [ ] Lock overlay visible and clear
- [ ] Requirement tech name displayed
- [ ] Cannot click/select locked buildings
- [ ] UI updates when research completes (reactive)
- [ ] All base buildings always available
- [ ] No TypeScript errors
- [ ] No console errors

### Nice to Have 🌟
- [ ] Smooth animations on unlock
- [ ] Tooltips with research path
- [ ] Empty state for no unlocked buildings
- [ ] Visual polish (icons, colors)

---

## 🐛 Common Issues & Solutions

### Issue 1: Buildings Don't Update After Research

**Symptom**: Research completes but locked buildings still show lock overlay

**Debug Steps**:
```typescript
// 1. Check if BuildMenu subscribes to research store
const unlockedTechs = useResearchStore((state) => state.unlockedTechs);
console.log('Unlocked techs:', unlockedTechs);

// 2. Check if isBuildingUnlocked returns correct value
console.log('Is bakery unlocked?', isBuildingUnlocked('bakery'));

// 3. Verify research requirement mapping
console.log('Bakery requires:', getBuildingRequirement('bakery'));
```

**Common Causes**:
1. BuildMenu not subscribed to research store changes
2. Tech ID mismatch (config says 'milling_tech' but checking 'milling')
3. Research store not updating unlockedTechs array

**Solution**:
```typescript
// Ensure correct subscription in BuildMenu
const unlockedTechs = useResearchStore((state) => state.unlockedTechs);

// Verify tech IDs match exactly
// buildings.ts: bakery: 'milling_tech'
// technologies.ts: id: 'milling_tech' (must match!)
```

---

### Issue 2: Lock Overlay Not Centered

**Symptom**: Lock icon appears in wrong position on card

**Debug Steps**:
1. Check if `.building-card.locked` has `position: relative`
2. Check if `.lock-overlay` has `position: absolute`
3. Inspect computed styles in DevTools

**Solution**:
```css
.building-card {
  position: relative; /* MUST have this */
}

.building-card.locked .lock-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2; /* Above content */
}
```

---

### Issue 3: Circular Dependency Warning

**Symptom**: Console shows "Circular dependency detected" when importing utilities

**Debug Steps**:
```bash
# Check import chain
buildingRequirements.ts → technologies.ts → buildings.ts → buildingRequirements.ts
```

**Solution**:
```typescript
// Use lazy import in getRequirementName()
export function getRequirementName(buildingId: BuildingType): string | null {
  const requirement = BUILDING_RESEARCH_REQUIREMENTS[buildingId];
  if (requirement === null) return null;
  
  // Lazy import to break circular dependency
  const { getTechnologyById } = require('../config/technologies');
  const tech = getTechnologyById(requirement);
  return tech?.name || requirement;
}
```

---

### Issue 4: Show Locked Toggle Not Working

**Symptom**: Clicking toggle doesn't hide locked buildings

**Debug Steps**:
```typescript
// Add console log to verify state updates
const [showLocked, setShowLocked] = useState(true);
console.log('Show locked:', showLocked);

// Check filter logic
const buildings = showLocked 
  ? allBuildings 
  : allBuildings.filter(b => isBuildingUnlocked(b.id));
console.log('Filtered buildings:', buildings.length);
```

**Solution**:
```typescript
// Ensure filter is applied correctly
const buildings = showLocked 
  ? allBuildings 
  : allBuildings.filter(b => isBuildingUnlocked(b.id));

// Ensure checkbox is controlled component
<input
  type="checkbox"
  checked={showLocked}
  onChange={(e) => setShowLocked(e.target.checked)}
/>
```

---

## 📝 Documentation Requirements

### Code Comments

Add to key functions:

```typescript
/**
 * Check if a building is available to build
 * 
 * Buildings can be locked behind research. This function checks:
 * 1. If building has a research requirement
 * 2. If that research is completed
 * 
 * @param buildingId - The building type to check
 * @returns true if unlocked and buildable
 * 
 * @example
 * isBuildingUnlocked('wheat_farm') // true (no requirement)
 * isBuildingUnlocked('bakery') // false (until milling_tech researched)
 */
```

### Commit Message

Use conventional commits:
```bash
feat(buildings): implement research-gated building unlocks

- Created buildingRequirements.ts utility for unlock logic
- Updated BuildMenu to filter locked buildings
- Added visual lock overlay with requirement display
- Added "Show Locked" toggle for better UX
- Integrated with research store for reactive updates

Closes: Building unlock system (Day 2)
Related: FEATURE_008 (Research System)
```

### Progress Report

Document in CHECKLIST.md:
```markdown
### Day 2 Notes
**Date**: [Today's date]

**Completed Tasks**:
- ✅ Created buildingRequirements.ts utility
- ✅ Updated BuildMenu with filtering logic
- ✅ Added lock overlay styling
- ✅ Integrated Show Locked toggle
- ✅ All tests passing

**Implementation Details**:
- Buildings now correctly gated behind research
- Lock overlay shows requirement tech name
- UI updates reactively when research completes
- Base buildings (wheat_farm, forest, etc.) always available
- Advanced buildings (bakery, sawmill, house_medium) locked until research

**Testing Status**:
- ✅ Base buildings available from start
- ✅ Advanced buildings locked initially
- ✅ Buildings unlock after research
- ✅ Show Locked toggle works correctly
- ✅ No console errors

**Next Steps**:
- Move to Day 3: Feature Flags System
```

---

## 🔄 End-of-Day Checklist

Before committing:
- [ ] Code compiles without errors (`npm run build`)
- [ ] Development server runs (`npm run dev`)
- [ ] All manual tests pass
- [ ] Console is clean (no errors or warnings)
- [ ] Code formatted (Biome or Prettier)
- [ ] Git commit with conventional message
- [ ] Push to feature branch
- [ ] Update CHECKLIST.md with progress

Before going home:
- [ ] Document any blockers
- [ ] Note questions for tomorrow
- [ ] Review Day 3 objectives (Feature Flags)

---

## 🚀 Next Steps

**Tomorrow (Day 3)**: Feature Flags System
- Implement dynamic feature unlocking
- Gate game mechanics behind research
- Example: Fatigue system unlocked by "Time Management" tech

**Preparation**: 
- Review technologies config for `unlock_feature` effects
- Identify game features that should be gated

---

## 🎯 Key Takeaways

**What you learned today**:
1. How to gate content behind progression systems
2. Reactive UI updates with Zustand subscriptions
3. Building reusable utility functions
4. Creating clear visual indicators for locked content
5. Avoiding circular dependencies in TypeScript

**Patterns to reuse**:
- Lock overlay design (can be used for other gated content)
- Requirement display pattern (shows what player needs)
- Show/hide toggle for better UX
- Utility function structure (pure functions, well-documented)

---

**Congratulations!** 🎉

You've implemented a core progression mechanic. Buildings now unlock as players research, creating a satisfying sense of advancement!

**Remember**: Test thoroughly, document clearly, and celebrate progress! 💪

Tomorrow you'll add even more depth with feature flags! 🚀
