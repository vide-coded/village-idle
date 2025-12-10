# Village Idle - AI Agent Instructions

## Project Overview
Village Idle is an incremental village-building game built with React, TypeScript, PixiJS, and Firebase. Players manage villagers, construct buildings, gather resources, and progress through a research tree. The game features a unique **real-time scheduling system** (35h/week work limit using actual device clock) and offline production calculation.

**Current State**: Alpha development, Phase 3 (Research & UI) in progress. 11 critical issues identified and documented in `code-review/` with organized sprint plans in `action-plan/`.

## Tech Stack

### Core
- **Framework**: React 18 + TypeScript (strict mode)
- **State Management**: Zustand with devtools & persist middleware
- **Renderer**: PixiJS v7 (via `@pixi/react`) for 16x16 tile grid
- **Styling**: Tailwind CSS for UI overlays
- **Build Tool**: Vite
- **Backend**: Firebase (Auth, Firestore) - currently placeholder implementation

### Key Dependencies
- `react-router-dom` v7 - Routing
- `zustand` v5 - Global state (6 stores: game, grid, building, resource, villager, research)
- `pixi.js` + `@pixi/react` - Canvas rendering
- `lucide-react` - Icons
- `uuid` - Entity IDs

## Architecture Patterns

### State Management (Zustand)
All game state lives in **6 separate stores** in `src/store/`:

```typescript
// Pattern: Each store is isolated, cross-store access via getState()
export const useResourceStore = create<ResourceState>()(
    devtools(
        persist(
            (set, get) => ({
                resources: INITIAL_RESOURCES,
                addResource: (type, amount) => {
                    const limit = getResourceLimit(type); // Cross-store read
                    set(state => ({
                        resources: {
                            ...state.resources,
                            [type]: Math.min(state.resources[type] + amount, limit)
                        }
                    }));
                }
            }),
            { name: 'village-idle-resources' }
        )
    )
);
```

**Critical**: Avoid circular dependencies between stores. Use dynamic imports or computed functions if needed (see `ISSUE_005`).

### Game Loop Architecture
The game runs on **three concurrent loops**:

1. **Production Loop** (`useProductionLoop`) - Every 10s, processes all buildings
2. **Building Updater** (`useBuildingUpdater`) - Every 1s, updates construction progress
3. **Auto-Save** (`useAutoSave`) - Every 30s, saves to localStorage

```typescript
// Hook pattern: Side effects in custom hooks, called from App.tsx
export const useProductionLoop = () => {
    const processProduction = useBuildingStore(state => state.processProduction);
    
    useEffect(() => {
        const interval = setInterval(() => {
            processProduction(); // Zustand action
        }, 10000);
        
        processProduction(); // Run immediately on mount
        return () => clearInterval(interval);
    }, [processProduction]);
};
```

### Real-Time Scheduling System
The **most complex mechanic**: Villagers work based on device clock (14:00 real = 14:00 game).

**Key files**:
- `src/utils/scheduleUtils.ts` - Validation, 35h/week calculation
- `src/types/schedule.ts` - Schedule types (7-day blocks)
- `src/store/villagerStore.ts` - assignWorkSchedule action

**Critical rules**:
- Weekends (Saturday/Sunday) are HARD LOCKED (no production, see `ISSUE_006`)
- Max 35 hours/week across Mon-Fri only
- Production calculated per 10s tick based on current time vs schedule

```typescript
// Check if villager is working NOW (device clock)
export function isVillagerWorking(villager: Villager, currentTime: Date): boolean {
    const dayOfWeek = currentTime.getDay(); // 0=Sunday, 6=Saturday
    
    // Weekend lockout
    if (dayOfWeek === 0 || dayOfWeek === 6) return false;
    
    const schedule = villager.schedule[dayOfWeek];
    const currentHour = currentTime.getHours();
    
    return schedule.blocks.some(block => 
        block.type === 'work' && 
        currentHour >= block.startHour && 
        currentHour < block.endHour
    );
}
```

### Building System
Buildings produce/consume resources, require workers, and can be upgraded.

**Pattern**: Config-driven definitions in `src/config/buildings.ts`

```typescript
export const BUILDINGS: Record<BuildingType, BuildingDefinition> = {
    wheat_farm: {
        id: 'wheat_farm',
        category: 'production', // production | transformation | storage | residential
        levels: {
            1: {
                cost: [{ resource: 'wood', amount: 10 }],
                productionRate: 360, // per HOUR (divided by 360 for 10s ticks)
                buildTime: 5 // seconds
            }
        }
    }
};
```

**Critical bug to avoid** (see `ISSUE_008`): Transformation buildings (bakery, sawmill) MUST consume input resources. Current implementation only produces output.

### Research System
Tech tree unlocks buildings, bonuses, and features.

**Current bug** (see `ISSUE_009`): Research unlocks but bonuses don't apply. Solution in `src/utils/researchEffects.ts`.

```typescript
// Correct pattern for applying research bonuses
import { applyProductionBonus } from '../utils/researchEffects';

// In calculateProduction:
let rate = baseRate * efficiency;
rate = applyProductionBonus(rate, resourceType); // Apply research bonuses
```

### File Structure
```
src/
├── store/          # 6 Zustand stores (game, grid, building, resource, villager, research)
├── components/     # React UI (organized by feature: building/, research/, villager/, ui/)
├── config/         # Static data (buildings.ts, technologies.ts, villagerTraits.ts)
├── hooks/          # Game loops (useProductionLoop, useBuildingUpdater, useAutoSave)
├── utils/          # Pure functions (productionUtils, scheduleUtils, researchEffects)
├── types/          # TypeScript definitions (mirroring store structure)
├── renderer/       # PixiJS rendering logic
└── lib/            # Third-party wrappers (Firebase, currently placeholder)
```

## Development Workflows

### Running the Game
```bash
npm run dev          # Vite dev server on :5173
npm run build        # TypeScript check + production build
npm run lint         # ESLint
npm run preview      # Preview production build
```

### Debug Mode
Game has built-in debug settings (see `ISSUE_007`):
- Toggle via `useGameStore.getState().settings.debug`
- Access debug panel: `Ctrl+Shift+D` (when implemented)
- Settings: `disableScheduleChecks`, `fastProduction`, `godMode`, etc.

**Old pattern (to remove)**: `if (import.meta.env.DEV) { bypass checks }` - This breaks testing!

### Testing Strategy
No automated tests currently. Manual testing workflow:

1. Start fresh game
2. Recruit villagers (initial: 3)
3. Assign work schedules (use debug mode to test quickly)
4. Place buildings (wheat_farm, forest, stone_mine)
5. Verify production after 10 seconds
6. Complete research (Agriculture I)
7. Verify bonus applies (+10% wheat production)

**Critical test**: Transformation buildings must consume inputs (see `ISSUE_008` test plan).

### Active Development Areas (Phase 3)
See `action-plan/phase3/CHECKLIST.md` for daily tasks:

- **Day 1-2**: Research effects & building unlocks (✅ COMPLETE)
- **Day 3-5**: Feature flags, UI polish, testing (IN PROGRESS)
- **Week 2**: Notifications, HUD improvements, animations

## Code Conventions

### Naming Patterns
- **Files**: `kebab-case.ts` (e.g., `production-utils.ts`)
- **Components**: `PascalCase.tsx` (e.g., `BuildingInfoPanel.tsx`)
- **Hooks**: `useCamelCase.ts` (e.g., `useProductionLoop.ts`)
- **Types**: `PascalCase` (e.g., `ResourceType`, `Building`)
- **Store actions**: `camelCase` (e.g., `addResource`, `assignWorkSchedule`)

### TypeScript Strictness
- Use `ResourceType` enum, not `string` (see `ISSUE_010`)
- Prefer `type` over `interface` for unions: `type BuildingType = 'wheat_farm' | ...`
- Store state interfaces always end in `State` or `Store`

### Import Conventions
- **Relative imports**: `../store/gameStore`, `./utils`
- **No path aliases**: Project doesn't use `@/` imports
- **Import order**: External libs → stores → types → utils → components

### State Updates
```typescript
// ✅ Correct: Immutable update
set(state => ({
    resources: {
        ...state.resources,
        [type]: newValue
    }
}));

// ❌ Wrong: Multiple set() calls (see ISSUE_003)
set({ field1: value1 });
set({ field2: value2 }); // Can cause race conditions
```

## Known Issues & Fixes

### Critical Issues (Block MVP)
1. **ISSUE_001**: Firebase integration is placeholder - needs full implementation (Sprint 2)
2. **ISSUE_008**: Bakery/Sawmill don't consume wheat/logs - infinite resources (Sprint 1, Priority 1)
3. **ISSUE_009**: Research bonuses calculated but never applied (Sprint 1, Priority 1)

### High Priority (Sprint 1)
4. **ISSUE_006**: Schedule validation counts weekend hours toward 35h limit (wrong!)
5. **ISSUE_007**: Hardcoded `import.meta.env.DEV` bypass breaks testing - need toggleable debug
6. **ISSUE_005**: Circular dependency in resource limits - use computed properties

### Medium Priority (Sprint 3)
7. **ISSUE_002**: Missing game settings (sound, language) in gameStore
8. **ISSUE_004**: Building `storage` field exists but unused - no collection mechanic
9. **ISSUE_010**: Weak TypeScript types (string instead of ResourceType)
10. **ISSUE_011**: No home assignment logic - villagers.homeId unused

### Low Priority
11. **ISSUE_003**: Grid chunk initialization uses multiple `set()` calls - refactor to atomic

**Full details**: See `code-review/README.md` and sprint plans in `action-plan/`.

## Domain-Specific Context

### Game Mechanics Glossary
- **Fatigue**: 0-100%, increases during work, decreases during rest. >80% = -50% production penalty
- **Happiness**: 0-100%, affected by housing and rest. >80% = +10% production bonus
- **Offline Production**: Calculated on app load based on time elapsed and schedules (not yet implemented)
- **Chunk**: 16x16 tile grid segment (expansion mechanic for future)
- **Transformation Building**: Consumes input resources to produce output (bakery: wheat→bread)

### Resource Types
```typescript
type ResourceType = 
    | 'wheat' | 'bread' // Food chain
    | 'wood' | 'plank' // Wood chain
    | 'stone' // Basic
    | 'iron' | 'water' | 'gold'; // Advanced (future)
```

### Production Calculation Formula
```typescript
// Final production rate per 10s tick
const rate = (
    baseRate * // From building config
    (efficiency / 100) * // Villager stats (happiness, fatigue, level)
    researchBonus * // From completed research (currently BROKEN)
    (10 / 3600) // Convert hourly rate to 10s
);
```

## Working with This Codebase

### Before Implementing Features
1. Check if issue exists in `code-review/` - don't duplicate bugs!
2. Read relevant feature spec in `FEATURE_XXX_*.md`
3. Check sprint plan in `action-plan/` for implementation order
4. Verify debug settings won't bypass your feature

### When Adding New Buildings
1. Add type to `BuildingType` in `config/buildings.ts`
2. Add definition to `BUILDINGS` object with all levels
3. Add emoji representation for UI
4. Add to research unlock requirements if not base building
5. Update `buildingRequirements.ts` if research-gated

### When Adding Research
1. Add to `config/technologies.ts` with prerequisites
2. Define effect in `src/utils/researchEffects.ts`
3. Ensure bonus applies in production calculation
4. Add visual indicator to affected UI components
5. Test: Complete research → bonus applies immediately

### When Modifying Stores
- **Never** create circular imports between stores
- Use `getState()` for cross-store reads: `useResourceStore.getState().resources`
- Keep actions small and focused (single responsibility)
- Use `devtools` middleware for time-travel debugging

## Questions to Ask

Before implementing, clarify:
- **Does this feature need research unlock?** Check tech tree dependencies
- **Does this affect offline production?** Consider time-based calculations
- **Does this interact with schedules?** Respect 35h/week and weekend lockout
- **Does this consume resources?** Verify consumption logic (avoid ISSUE_008)
- **Is there a debug mode?** Add toggle if it bypasses core mechanics

## Quick Reference

- **Main game loop**: `src/hooks/useProductionLoop.ts` (every 10s)
- **Schedule logic**: `src/utils/scheduleUtils.ts` (isVillagerWorking, validateSchedule)
- **Production calculation**: `src/utils/productionUtils.ts` (calculateProduction)
- **Research bonuses**: `src/utils/researchEffects.ts` (applyProductionBonus)
- **Building definitions**: `src/config/buildings.ts` (all building stats)
- **Tech tree**: `src/config/technologies.ts` (research tree)
- **Issue tracker**: `code-review/QUICK_REFERENCE.md` (triage guide)
- **Current sprint**: `action-plan/SPRINT_1_CRITICAL.md` (active work)

---

**Last Updated**: November 21, 2025 (Phase 3, Day 2 complete)  
**For more context**: Read `INDEX.md`, `GLOSSARY.md`, and `action-plan/START_HERE.md`
