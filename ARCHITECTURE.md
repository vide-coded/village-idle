# 🏗️ Village Idle - Technical Architecture

## Overview

Village Idle is built as a **Single Page Application (SPA)** using modern web technologies with a focus on performance, maintainability, and clean architecture.

## Technology Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2+ | UI framework |
| TypeScript | 5.9+ | Type safety |
| Vite | 7.2+ | Build tool & dev server |
| Zustand | 5.0+ | State management |
| PixiJS | 7.3+ | Canvas rendering |
| Tailwind CSS | 4.1+ | Styling |
| React Router | 7.9+ | Client-side routing |

### Supporting Libraries

- **lucide-react**: Icon library
- **uuid**: Entity ID generation
- **firebase**: Backend services (placeholder)
- **clsx** + **tailwind-merge**: Dynamic className utilities

## Architecture Principles

### 1. **Separation of Concerns**

```
Presentation Layer (React Components)
         ↓
Business Logic Layer (Zustand Stores + Utils)
         ↓
Data Layer (LocalStorage + Firebase)
```

### 2. **Unidirectional Data Flow**

```
User Action → Store Action → State Update → Component Re-render
```

### 3. **Modular Design**

Each major feature is self-contained with:
- Dedicated store slice
- Feature-specific components
- Utility functions
- Type definitions

## State Management Architecture

### Store Structure

The application uses **6 independent Zustand stores**:

```typescript
// Each store follows this pattern:
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface StoreState {
  // State
  data: DataType;
  
  // Actions
  updateData: (newData: DataType) => void;
}

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        data: initialValue,
        
        // Actions
        updateData: (newData) => set({ data: newData }),
      }),
      { name: 'village-idle-store-name' }
    )
  )
);
```

### Store Responsibilities

#### 1. **gameStore** (`src/store/gameStore.ts`)
- **Purpose**: Global game state
- **State**: 
  - `isPaused`: Game pause state
  - `lastTick`: Last production tick timestamp
  - `settings`: Game settings (debug, audio, etc.)
- **Actions**: `togglePause()`, `tick()`, `updateSettings()`

#### 2. **gridStore** (`src/store/gridStore.ts`)
- **Purpose**: Grid/tile management
- **State**:
  - `chunks`: Map of 16x16 grid chunks
  - `selectedTile`: Currently selected tile
- **Actions**: `initChunk()`, `selectTile()`, `getTile()`

#### 3. **buildingStore** (`src/store/buildingStore.ts`)
- **Purpose**: Building lifecycle
- **State**:
  - `buildings`: Map of placed buildings by ID
  - `selectedBuildingId`: Currently selected building
  - `placementMode`: Building being placed
- **Actions**: 
  - `placeBuilding()`, `upgradeBuilding()`, `destroyBuilding()`
  - `assignVillagerToBuilding()`, `processProduction()`

#### 4. **resourceStore** (`src/store/resourceStore.ts`)
- **Purpose**: Resource inventory
- **State**:
  - `inventory`: Current resource amounts
- **Actions**: `addResource()`, `removeResource()`, `canAfford()`

#### 5. **villagerStore** (`src/store/villagerStore.ts`)
- **Purpose**: Villager management
- **State**:
  - `villagers`: Array of all villagers
  - `selectedVillagerId`: Currently selected villager
  - `autoRecruitEnabled`: Auto-recruitment setting
- **Actions**: 
  - `recruitVillager()`, `assignWorkSchedule()`
  - `getCurrentActivity()`, `updateStats()`

#### 6. **researchStore** (`src/store/researchStore.ts`)
- **Purpose**: Tech tree progression
- **State**:
  - `unlockedTechs`: Set of unlocked tech IDs
  - `activeResearch`: Currently researching tech
  - `researchProgress`: Progress map
- **Actions**: `startResearch()`, `completeResearch()`, `isUnlocked()`

### Cross-Store Communication

Stores access each other via `getState()`:

```typescript
// In buildingStore.ts
import { useResourceStore } from './resourceStore';

const placeBuilding = () => {
  const resources = useResourceStore.getState().inventory;
  const removeResource = useResourceStore.getState().removeResource;
  
  if (canAfford(cost, resources)) {
    cost.forEach(({ resource, amount }) => removeResource(resource, amount));
    // ... place building
  }
};
```

**Rule**: Never create circular dependencies. If needed, use computed functions.

## Game Loop Architecture

### 3 Concurrent Loops

#### 1. Production Loop (`useProductionLoop`)

**Interval**: 10 seconds  
**Location**: `src/hooks/useProductionLoop.ts`

```typescript
export const useProductionLoop = () => {
  const processProduction = useBuildingStore(state => state.processProduction);
  
  useEffect(() => {
    const interval = setInterval(() => {
      processProduction(); // Calculate production for all buildings
    }, 10000);
    
    processProduction(); // Run immediately on mount
    return () => clearInterval(interval);
  }, [processProduction]);
};
```

**Process**:
1. Iterate through all buildings
2. Check if villager is assigned and working NOW
3. Calculate production based on:
   - Base rate from building config
   - Villager efficiency (level, happiness, fatigue)
   - Research bonuses
   - Time elapsed
4. Add resources to building storage
5. Auto-transport to warehouses if roads exist

#### 2. Building Updater (`useBuildingUpdater`)

**Interval**: 1 second  
**Location**: `src/hooks/useBuildingUpdater.ts`

**Purpose**: Update construction progress for buildings under construction

```typescript
export const useBuildingUpdater = () => {
  const updateBuildings = useBuildingStore(state => state.updateConstructionProgress);
  
  useEffect(() => {
    const interval = setInterval(() => {
      updateBuildings();
    }, 1000);
    
    return () => clearInterval(interval);
  }, [updateBuildings]);
};
```

#### 3. Auto-Save (`useAutoSave`)

**Interval**: 30 seconds  
**Location**: `src/hooks/useAutoSave.ts`

**Purpose**: Persist state to localStorage

All stores use Zustand's `persist` middleware, so auto-save happens automatically. This hook ensures UI updates occur.

## Real-Time Scheduling System

### Core Concept

Villagers work based on **device clock**, not in-game time:
- If real time is 14:00 Tuesday, and villager is scheduled to work 14:00-17:00, they're working NOW
- Max 35 hours/week (Monday-Friday only)
- Weekends (Sat/Sun) are HARD LOCKED

### Implementation

**Key File**: `src/utils/scheduleUtils.ts`

```typescript
// Check if villager is working at current device time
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

// Validate schedule doesn't exceed 35h/week
export function validateSchedule(schedule: Schedule): ValidationResult {
  let totalHours = 0;
  
  // Only count Monday-Friday (days 1-5)
  for (let day = 1; day <= 5; day++) {
    schedule[day].blocks.forEach(block => {
      if (block.type === 'work') {
        totalHours += (block.endHour - block.startHour);
      }
    });
  }
  
  return {
    valid: totalHours <= 35,
    totalHours,
    message: totalHours > 35 ? '35h/week limit exceeded' : 'Valid schedule'
  };
}
```

### Offline Production

When app is closed, production continues based on schedules:

```typescript
// Pseudo-code for offline calculation
function calculateOfflineProduction(lastConnected: Date, currentTime: Date) {
  const timeElapsed = currentTime - lastConnected;
  const production = {};
  
  // For each villager
  villagers.forEach(villager => {
    // For each hour in timeElapsed
    for (let hour = 0; hour < Math.floor(timeElapsed / 3600000); hour++) {
      const checkTime = new Date(lastConnected.getTime() + hour * 3600000);
      
      if (isVillagerWorking(villager, checkTime)) {
        // Calculate production for this hour
        const amount = calculateProduction(villager, building);
        production[resource] += amount;
      }
    }
  });
  
  return production;
}
```

## Rendering Architecture

### Hybrid Rendering

**PixiJS** (Canvas) + **React** (DOM)

```
┌─────────────────────────────────────┐
│         React Root                  │
│  ┌───────────────────────────────┐  │
│  │    React Router               │  │
│  │  ┌─────────────────────────┐  │  │
│  │  │  Layout Component       │  │  │
│  │  │ ┌─────────────────────┐ │  │  │
│  │  │ │  PixiJS Canvas      │ │  │  │ ← Game Grid
│  │  │ │  (GameCanvas.tsx)   │ │  │  │
│  │  │ └─────────────────────┘ │  │  │
│  │  │                         │  │  │
│  │  │  [UI Overlays]          │  │  │ ← React Components
│  │  │  - BuildMenu            │  │  │
│  │  │  - VillagerList         │  │  │
│  │  │  - HUD                  │  │  │
│  │  └─────────────────────────┘  │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

### PixiJS Integration

**Component**: `src/components/GameCanvas.tsx`

```typescript
export const GameCanvas = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  
  useEffect(() => {
    if (!canvasRef.current) return;
    
    // Initialize PixiJS Application
    const app = new Application({
      width: 800,
      height: 600,
      backgroundColor: 0x1a1a1a,
    });
    
    canvasRef.current.appendChild(app.view as HTMLCanvasElement);
    appRef.current = app;
    
    // Render game grid
    renderGrid(app);
    
    return () => {
      app.destroy();
    };
  }, []);
  
  return <div ref={canvasRef} className="w-full h-full" />;
};
```

### Why This Approach?

- **PixiJS**: High-performance 2D rendering for game grid (16x16 tiles × N chunks)
- **React**: Rich UI overlays with state management
- **Separation**: Game world (Canvas) vs UI (DOM) for optimal performance

## Styling Strategy

### Tailwind CSS Only

**No vanilla CSS files** - all styling via Tailwind utility classes:

```tsx
// ✅ Correct
<div className="fixed bottom-20 left-20 w-[600px] max-h-[70vh] bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl">

// ❌ Wrong
<div className="build-menu">
// build-menu.css
```

### Global Styles

**File**: `src/index.css`

```css
@import "tailwindcss";

:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
}

body {
  margin: 0;
  padding: 0;
  overflow: hidden;
  background-color: #1a1a1a;
  color: #ffffff;
}
```

**Only global resets and Tailwind imports** - no component-specific styles.

## Build & Bundle Strategy

### Vite Configuration

**File**: `vite.config.ts`

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/config': path.resolve(__dirname, './src/config'),
      '@/hooks': path.resolve(__dirname, './src/hooks'),
      '@/lib': path.resolve(__dirname, './src/lib'),
      '@/store': path.resolve(__dirname, './src/store'),
      '@/types': path.resolve(__dirname, './src/types'),
      '@/utils': path.resolve(__dirname, './src/utils'),
    },
  },
});
```

### Code Splitting

**Lazy-loaded routes** (future):

```typescript
const TechTree = lazy(() => import('@/components/research/TechTree'));
const VillagerList = lazy(() => import('@/components/villager/VillagerList'));
```

### Bundle Size Targets

- **Initial JS**: < 100KB gzipped
- **Total CSS**: < 20KB gzipped
- **Vendor chunks**: Separate for better caching

## Data Flow Examples

### Example 1: Building Placement

```
1. User clicks "Place Building" in BuildMenu
   ↓
2. BuildMenu calls: useBuildingStore.setPlacementMode(buildingType)
   ↓
3. buildingStore updates: placementMode = buildingType
   ↓
4. GameCanvas re-renders, shows ghost preview
   ↓
5. User clicks tile on canvas
   ↓
6. GameCanvas calls: buildingStore.placeBuilding(x, y)
   ↓
7. buildingStore:
   - Validates placement
   - Calls resourceStore.removeResource() for costs
   - Creates building entity
   - Updates buildings map
   ↓
8. GameCanvas re-renders with new building
9. BuildMenu re-renders (placement mode cleared)
```

### Example 2: Production Tick

```
1. useProductionLoop interval fires (every 10s)
   ↓
2. Calls: buildingStore.processProduction()
   ↓
3. For each building:
   - Get assigned villager
   - Check if villager is working NOW (scheduleUtils.isVillagerWorking)
   - If yes:
     a. Get base production rate from building config
     b. Calculate efficiency (villager stats, research bonuses)
     c. Compute production amount
     d. Call resourceStore.addResource(type, amount)
   ↓
4. resourceStore updates inventory
   ↓
5. All components subscribed to resources re-render
   (HUD, resource displays, etc.)
```

## Performance Optimizations

### 1. Selective Re-renders

```typescript
// ✅ Subscribe only to needed state
const resources = useResourceStore(state => state.inventory);

// ❌ Subscribe to entire store
const store = useResourceStore();
```

### 2. Memoization (When Needed)

```typescript
const expensiveCalculation = useMemo(() => 
  villagers.reduce((sum, v) => sum + v.productivity, 0),
  [villagers]
);
```

### 3. Debouncing User Input

```typescript
const debouncedSearch = useDeferredValue(searchQuery);
```

### 4. Virtual Scrolling (Future)

For large villager/building lists (>100 items).

## Security Considerations

### LocalStorage Persistence

- All game state saved to localStorage
- No sensitive data (it's a single-player game)
- Backup/export functionality planned

### Firebase Integration (Placeholder)

```typescript
// src/lib/firebase.ts
export const initializeFirebaseAuth = async () => {
  // TODO: Real implementation
  return { success: false, error: 'Not implemented' };
};
```

**When implemented**:
- Firebase Auth for optional cloud saves
- Firestore for leaderboards (non-competitive)
- Cloud Functions for server-side validation

## Testing Strategy

**Current**: Manual testing  
**Future**: 
- Unit tests for utility functions (scheduleUtils, productionUtils)
- Integration tests for store actions
- E2E tests for critical paths (building placement, production)

## Debugging Tools

### Zustand DevTools

```typescript
// Access in console
window.__ZUSTAND_DEVTOOLS__
```

### React DevTools

Standard React DevTools support for component inspection.

### Debug Mode

```typescript
// Enable in console
useGameStore.getState().settings.debug = true;
```

**Features** (when fully implemented):
- Bypass schedule checks
- Fast production (10x speed)
- God mode (infinite resources)
- Time travel (change device time simulation)

## Known Architectural Debt

See `code-review/` for detailed issues:

1. **ISSUE_005**: Circular dependency in resource limit calculations
2. **ISSUE_003**: Grid chunk initialization uses multiple `set()` calls (should be atomic)
3. **ISSUE_001**: Firebase integration is placeholder
4. **ISSUE_010**: Weak TypeScript types (strings instead of enums in places)

## Future Architecture Enhancements

### Phase 4+

- **Web Workers**: Move production calculation off main thread
- **IndexedDB**: Replace localStorage for better performance
- **WebSockets**: Real-time multiplayer events
- **Service Worker**: True PWA with offline support
- **WebAssembly**: Performance-critical calculations (if needed)

---

**Last Updated**: November 21, 2025  
**Version**: 0.1.0 (Alpha)
