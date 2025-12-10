# 📅 Phase 3 - Day 7: HUD Improvements

**Goal**: Enhance the game HUD with better resource display and controls  
**Estimated Time**: 8 hours  
**Priority**: 🟡 High

---

## 🎯 Objectives

By end of day:
- ✅ Redesigned resource display with storage indicators
- ✅ Production rate indicators
- ✅ Quick action buttons
- ✅ Mini-map or overview panel
- ✅ Game speed controls
- ✅ Responsive mobile-friendly HUD

---

## 📋 Pre-Flight Checklist

Before starting:
- [ ] Day 6 completed (Notifications working)
- [ ] Research system functional
- [ ] Resource system working
- [ ] Tailwind CSS configured
- [ ] No TypeScript errors

---

## 🔨 Implementation Tasks

### Task 1: Enhanced Resource Display (2 hours)

#### 1.1 Resource Card Component

Create `src/components/hud/ResourceCard.tsx`:

```typescript
import React from 'react';
import { ResourceType } from '../../types/resources';
import { useResourceStore } from '../../store/resourceStore';
import { useResearchStore } from '../../store/researchStore';

interface ResourceCardProps {
  resource: ResourceType;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const amount = useResourceStore(state => state.resources[resource]);
  const capacity = useResourceStore(state => state.storageCapacity[resource]);
  const hasStorage = useResearchStore(state => state.hasFeature('storage_system'));
  const productionRate = useResourceStore(state => state.productionRates?.[resource] || 0);
  
  const getResourceIcon = (resource: ResourceType): string => {
    switch (resource) {
      case 'food': return '🌾';
      case 'wood': return '🪵';
      case 'stone': return '🪨';
      case 'gold': return '💰';
      default: return '❓';
    }
  };
  
  const getResourceColor = (resource: ResourceType): string => {
    switch (resource) {
      case 'food': return 'from-yellow-500 to-orange-500';
      case 'wood': return 'from-green-600 to-green-800';
      case 'stone': return 'from-gray-500 to-gray-700';
      case 'gold': return 'from-yellow-400 to-yellow-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };
  
  const percentFull = hasStorage && capacity !== Infinity 
    ? (amount / capacity) * 100 
    : 0;
  
  const isNearFull = percentFull > 90;
  const isFull = percentFull >= 100;
  
  return (
    <div 
      className={`
        resource-card
        bg-gradient-to-br ${getResourceColor(resource)}
        text-white rounded-lg p-3 shadow-md
        transition-all hover:shadow-lg hover:scale-105
        ${isFull ? 'ring-2 ring-red-500 animate-pulse' : ''}
      `}
    >
      {/* Icon & Name */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{getResourceIcon(resource)}</span>
          <span className="text-sm font-semibold capitalize">{resource}</span>
        </div>
        
        {/* Production Rate */}
        {productionRate !== 0 && (
          <span className={`text-xs ${productionRate > 0 ? 'text-green-200' : 'text-red-200'}`}>
            {productionRate > 0 ? '+' : ''}{productionRate.toFixed(1)}/s
          </span>
        )}
      </div>
      
      {/* Amount */}
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold">
          {Math.floor(amount).toLocaleString()}
        </span>
        
        {hasStorage && capacity !== Infinity && (
          <span className="text-sm text-white/70">
            / {capacity.toLocaleString()}
          </span>
        )}
      </div>
      
      {/* Storage Bar */}
      {hasStorage && capacity !== Infinity && (
        <div className="mt-2">
          <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div 
              className={`
                h-full transition-all duration-300
                ${isFull ? 'bg-red-400' : isNearFull ? 'bg-yellow-400' : 'bg-white/80'}
              `}
              style={{ width: `${Math.min(percentFull, 100)}%` }}
            />
          </div>
          
          {isNearFull && (
            <p className="text-xs text-yellow-200 mt-1">
              ⚠️ {isFull ? 'Storage full!' : 'Nearly full'}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
```

#### 1.2 Resource Panel

Create `src/components/hud/ResourcePanel.tsx`:

```typescript
import React from 'react';
import { ResourceCard } from './ResourceCard';
import { ResourceType } from '../../types/resources';

const RESOURCES: ResourceType[] = ['food', 'wood', 'stone', 'gold'];

export const ResourcePanel: React.FC = () => {
  return (
    <div className="resource-panel">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-4">
        {RESOURCES.map(resource => (
          <ResourceCard key={resource} resource={resource} />
        ))}
      </div>
    </div>
  );
};
```

#### Deliverable
- [ ] Resource cards with icons and amounts
- [ ] Storage indicators
- [ ] Production rate display
- [ ] Warning colors when nearly full

---

### Task 2: Production Rate Calculator (1.5 hours)

#### 2.1 Add Production Tracking to Resource Store

Update `src/store/resourceStore.ts`:

```typescript
interface ResourceState {
  // ... existing
  productionRates: Record<ResourceType, number>;
  consumptionRates: Record<ResourceType, number>;
  updateProductionRates: () => void;
}

const createResourceStore = create<ResourceState>((set, get) => ({
  // ... existing
  productionRates: {
    food: 0,
    wood: 0,
    stone: 0,
    gold: 0
  },
  consumptionRates: {
    food: 0,
    wood: 0,
    stone: 0,
    gold: 0
  },
  
  updateProductionRates: () => {
    const buildingStore = useBuildingStore.getState();
    const buildings = buildingStore.buildings;
    
    const production: Record<ResourceType, number> = {
      food: 0,
      wood: 0,
      stone: 0,
      gold: 0
    };
    
    buildings.forEach(building => {
      if (!building.isConstructed) return;
      
      const prod = calculateProduction(building, building.efficiency, 1);
      if (prod) {
        production[prod.resource] += prod.amount;
      }
    });
    
    // Calculate villager consumption (food)
    const villagerStore = useVillagerStore?.getState();
    const villagerCount = villagerStore?.villagers.length || 0;
    const foodConsumption = villagerCount * 0.1; // 0.1 food/s per villager
    
    set({
      productionRates: production,
      consumptionRates: {
        food: foodConsumption,
        wood: 0,
        stone: 0,
        gold: 0
      }
    });
  }
}));
```

#### 2.2 Update Rates Periodically

Update `src/hooks/useGameLoop.ts`:

```typescript
export function useGameLoop() {
  const updateProductionRates = useResourceStore(state => state.updateProductionRates);
  
  useEffect(() => {
    // Update production rates every 2 seconds
    const rateInterval = setInterval(() => {
      updateProductionRates();
    }, 2000);
    
    return () => clearInterval(rateInterval);
  }, [updateProductionRates]);
  
  // ... existing game loop ...
}
```

#### Deliverable
- [ ] Production rates calculated
- [ ] Consumption rates tracked
- [ ] Rates updated periodically
- [ ] Display net production

---

### Task 3: Quick Action Bar (2 hours)

#### 3.1 Quick Action Component

Create `src/components/hud/QuickActions.tsx`:

```typescript
import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { useNotificationStore } from '../../store/notificationStore';

export const QuickActions: React.FC = () => {
  const isPaused = useGameStore(state => state.isPaused);
  const gameSpeed = useGameStore(state => state.gameSpeed);
  const togglePause = useGameStore(state => state.togglePause);
  const setGameSpeed = useGameStore(state => state.setGameSpeed);
  const notify = useNotificationStore(state => state.info);
  
  const speedOptions = [
    { value: 0.5, label: '0.5x', icon: '🐌' },
    { value: 1, label: '1x', icon: '▶️' },
    { value: 2, label: '2x', icon: '⏩' },
    { value: 3, label: '3x', icon: '⚡' }
  ];
  
  const handleSpeedChange = (speed: number) => {
    setGameSpeed(speed);
    notify(`Game Speed: ${speed}x`);
  };
  
  const handleSave = () => {
    // TODO: Implement save functionality
    notify('Game Saved', 'Progress has been saved');
  };
  
  return (
    <div className="quick-actions flex items-center gap-2 bg-gray-800 text-white rounded-lg p-2 shadow-lg">
      {/* Pause/Play */}
      <button
        onClick={togglePause}
        className={`
          px-4 py-2 rounded font-semibold transition-all
          ${isPaused 
            ? 'bg-green-600 hover:bg-green-700' 
            : 'bg-yellow-600 hover:bg-yellow-700'
          }
        `}
        title={isPaused ? 'Resume' : 'Pause'}
      >
        {isPaused ? '▶️ Resume' : '⏸️ Pause'}
      </button>
      
      {/* Speed Controls */}
      <div className="flex items-center gap-1 bg-gray-700 rounded px-2 py-1">
        <span className="text-xs text-gray-300 mr-2">Speed:</span>
        {speedOptions.map(option => (
          <button
            key={option.value}
            onClick={() => handleSpeedChange(option.value)}
            className={`
              px-3 py-1 rounded text-sm transition-all
              ${gameSpeed === option.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
              }
            `}
            title={`Speed: ${option.label}`}
          >
            {option.icon}
          </button>
        ))}
      </div>
      
      {/* Save Button */}
      <button
        onClick={handleSave}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold transition-all"
        title="Save Game"
      >
        💾 Save
      </button>
    </div>
  );
};
```

#### 3.2 Add Game Control to Store

Update `src/store/gameStore.ts` (or create if doesn't exist):

```typescript
import { create } from 'zustand';

interface GameState {
  isPaused: boolean;
  gameSpeed: number;
  lastTickTime: number;
  
  togglePause: () => void;
  setGameSpeed: (speed: number) => void;
  setPaused: (paused: boolean) => void;
}

export const useGameStore = create<GameState>((set) => ({
  isPaused: false,
  gameSpeed: 1,
  lastTickTime: Date.now(),
  
  togglePause: () => set(state => ({ 
    isPaused: !state.isPaused 
  })),
  
  setGameSpeed: (speed) => set({ gameSpeed: speed }),
  
  setPaused: (paused) => set({ isPaused: paused })
}));
```

#### Deliverable
- [ ] Pause/resume button
- [ ] Game speed controls
- [ ] Save button
- [ ] Visual feedback for active state

---

### Task 4: Statistics Panel (1.5 hours)

#### 4.1 Statistics Component

Create `src/components/hud/StatisticsPanel.tsx`:

```typescript
import React from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { useBuildingStore } from '../../store/buildingStore';
import { useVillagerStore } from '../../store/villagerStore';
import { useResearchStore } from '../../store/researchStore';

export const StatisticsPanel: React.FC = () => {
  const resources = useResourceStore(state => state.resources);
  const productionRates = useResourceStore(state => state.productionRates);
  const buildings = useBuildingStore(state => state.buildings);
  const villagers = useVillagerStore(state => state.villagers);
  const completedTechs = useResearchStore(state => state.completed);
  
  const totalResources = Object.values(resources).reduce((sum, val) => sum + val, 0);
  const totalProduction = Object.values(productionRates).reduce((sum, val) => sum + val, 0);
  const activeBuildings = buildings.filter(b => b.isConstructed).length;
  const idleVillagers = villagers.filter(v => !v.assignedBuilding).length;
  
  const stats = [
    {
      label: 'Total Resources',
      value: Math.floor(totalResources).toLocaleString(),
      icon: '💎'
    },
    {
      label: 'Production Rate',
      value: `${totalProduction.toFixed(1)}/s`,
      icon: '⚙️',
      color: totalProduction > 0 ? 'text-green-400' : 'text-gray-400'
    },
    {
      label: 'Buildings',
      value: activeBuildings,
      icon: '🏛️'
    },
    {
      label: 'Villagers',
      value: `${villagers.length} (${idleVillagers} idle)`,
      icon: '👥',
      color: idleVillagers > 0 ? 'text-yellow-400' : 'text-green-400'
    },
    {
      label: 'Technologies',
      value: completedTechs.length,
      icon: '🔬'
    }
  ];
  
  return (
    <div className="statistics-panel bg-gray-800 text-white rounded-lg p-4 shadow-lg">
      <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
        📊 Statistics
      </h3>
      
      <div className="space-y-2">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <span className="text-sm text-gray-300 flex items-center gap-2">
              <span>{stat.icon}</span>
              <span>{stat.label}:</span>
            </span>
            <span className={`font-semibold ${stat.color || 'text-white'}`}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
```

#### Deliverable
- [ ] Statistics panel showing key metrics
- [ ] Real-time updates
- [ ] Color-coded warnings

---

### Task 5: HUD Layout & Mobile Responsive (1 hour)

#### 5.1 Main HUD Component

Create `src/components/hud/GameHUD.tsx`:

```typescript
import React, { useState } from 'react';
import { ResourcePanel } from './ResourcePanel';
import { QuickActions } from './QuickActions';
import { StatisticsPanel } from './StatisticsPanel';

export const GameHUD: React.FC = () => {
  const [showStats, setShowStats] = useState(true);
  
  return (
    <div className="game-hud">
      {/* Top Bar - Resources & Quick Actions */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-gray-900/95 to-transparent pt-2 pb-8">
        <div className="container mx-auto px-4">
          {/* Resources */}
          <ResourcePanel />
          
          {/* Quick Actions */}
          <div className="flex justify-center mt-3">
            <QuickActions />
          </div>
        </div>
      </div>
      
      {/* Side Panel - Statistics (Desktop) */}
      <div className="hidden lg:block fixed top-24 right-4 z-40">
        <StatisticsPanel />
      </div>
      
      {/* Bottom Bar - Statistics Toggle (Mobile) */}
      <div className="lg:hidden fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setShowStats(!showStats)}
          className="bg-gray-800 text-white p-3 rounded-full shadow-lg"
        >
          📊
        </button>
        
        {showStats && (
          <div className="absolute bottom-16 right-0 w-64">
            <StatisticsPanel />
          </div>
        )}
      </div>
    </div>
  );
};
```

#### 5.2 Update App Layout

Update `src/App.tsx`:

```typescript
import { GameHUD } from './components/hud/GameHUD';

export const App: React.FC = () => {
  return (
    <div className="app relative min-h-screen bg-gray-900">
      {/* HUD */}
      <GameHUD />
      
      {/* Main Game Area */}
      <div className="pt-40 pb-20">
        {/* Game content */}
      </div>
      
      {/* Notifications */}
      <ToastContainer />
    </div>
  );
};
```

#### Deliverable
- [ ] Cohesive HUD layout
- [ ] Mobile responsive
- [ ] Toggle-able panels on mobile
- [ ] Clean, professional appearance

---

## 🎯 End-of-Day Checklist

### Functionality
- [ ] Resource display enhanced
- [ ] Production rates visible
- [ ] Storage indicators working
- [ ] Quick actions functional
- [ ] Statistics panel showing data
- [ ] Mobile responsive

### UI/UX
- [ ] Modern, clean design
- [ ] Color-coded information
- [ ] Smooth animations
- [ ] Intuitive controls
- [ ] Professional appearance

### Code Quality
- [ ] No TypeScript errors
- [ ] Reusable components
- [ ] Proper state management
- [ ] Performance optimized

### Documentation
- [ ] CHECKLIST.md updated
- [ ] Commit with screenshots
- [ ] Notes on design decisions

---

## 🐛 Common Issues & Solutions

### Issue: Production Rates Not Updating

**Solution**: Check if `updateProductionRates` is called periodically

### Issue: HUD Overlaps Game Content

**Solution**: Add proper padding to game content area

### Issue: Mobile Layout Broken

**Solution**: Test at different breakpoints, use Tailwind responsive classes

---

## 🎯 Success Criteria

Day 7 complete when:
- ✅ HUD redesigned and functional
- ✅ Resource display enhanced
- ✅ Production rates visible
- ✅ Quick actions working
- ✅ Statistics panel informative
- ✅ Fully responsive
- ✅ Professional appearance

---

## 📚 References

**Files Created**:
- `src/components/hud/ResourceCard.tsx`
- `src/components/hud/ResourcePanel.tsx`
- `src/components/hud/QuickActions.tsx`
- `src/components/hud/StatisticsPanel.tsx`
- `src/components/hud/GameHUD.tsx`
- `src/store/gameStore.ts`

**Files Modified**:
- `src/store/resourceStore.ts`
- `src/hooks/useGameLoop.ts`
- `src/App.tsx`

**Next Day Preview**: Day 8 - Panel Enhancements

---

**Time to polish the HUD!** 🎮✨
