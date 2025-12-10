# 📅 Phase 3 - Day 8: Panel Enhancements

**Goal**: Polish and enhance all game panels (buildings, villagers, research)  
**Estimated Time**: 8 hours  
**Priority**: 🟡 High

---

## 🎯 Objectives

By end of day:
- ✅ Building panel redesigned with better UX
- ✅ Villager panel enhanced with filtering
- ✅ Research panel improved (completed Day 4)
- ✅ Collapsible sections and tabs
- ✅ Search and filter functionality
- ✅ Smooth panel animations

---

## 📋 Pre-Flight Checklist

Before starting:
- [ ] Day 7 completed (HUD improvements)
- [ ] All stores functional
- [ ] Tailwind CSS configured
- [ ] No TypeScript errors

---

## 🔨 Implementation Tasks

### Task 1: Enhanced Building Panel (2.5 hours)

#### 1.1 Building List with Filters

Create `src/components/buildings/BuildingPanel.tsx`:

```typescript
import React, { useState, useMemo } from 'react';
import { useBuildingStore } from '../../store/buildingStore';
import { useResearchStore } from '../../store/researchStore';
import { BuildingCard } from './BuildingCard';
import { buildingTypes } from '../../config/buildings';

type BuildingFilter = 'all' | 'available' | 'locked' | 'built';
type BuildingCategory = 'all' | 'production' | 'housing' | 'military' | 'special';

export const BuildingPanel: React.FC = () => {
  const [filter, setFilter] = useState<BuildingFilter>('all');
  const [category, setCategory] = useState<BuildingCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const buildings = useBuildingStore(state => state.buildings);
  const completedTechs = useResearchStore(state => state.completed);
  
  const filteredBuildings = useMemo(() => {
    let result = Object.values(buildingTypes);
    
    // Filter by availability
    if (filter === 'available') {
      result = result.filter(bt => 
        bt.requirements.every(req => completedTechs.includes(req))
      );
    } else if (filter === 'locked') {
      result = result.filter(bt => 
        !bt.requirements.every(req => completedTechs.includes(req))
      );
    } else if (filter === 'built') {
      const builtTypes = buildings.map(b => b.type);
      result = result.filter(bt => builtTypes.includes(bt.type));
    }
    
    // Filter by category
    if (category !== 'all') {
      result = result.filter(bt => bt.category === category);
    }
    
    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(bt =>
        bt.name.toLowerCase().includes(term) ||
        bt.description.toLowerCase().includes(term)
      );
    }
    
    return result;
  }, [filter, category, searchTerm, buildings, completedTechs]);
  
  const filterOptions: { value: BuildingFilter; label: string; icon: string }[] = [
    { value: 'all', label: 'All', icon: '🏗️' },
    { value: 'available', label: 'Available', icon: '✅' },
    { value: 'locked', label: 'Locked', icon: '🔒' },
    { value: 'built', label: 'Built', icon: '🏛️' }
  ];
  
  const categoryOptions: { value: BuildingCategory; label: string; icon: string }[] = [
    { value: 'all', label: 'All', icon: '🏗️' },
    { value: 'production', label: 'Production', icon: '⚙️' },
    { value: 'housing', label: 'Housing', icon: '🏠' },
    { value: 'military', label: 'Military', icon: '⚔️' },
    { value: 'special', label: 'Special', icon: '✨' }
  ];
  
  return (
    <div className="building-panel h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="building-header bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-md">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          🏗️ Buildings
        </h2>
        <p className="text-blue-100 text-sm mt-1">
          Construct buildings to advance your civilization
        </p>
      </div>
      
      {/* Search & Filters */}
      <div className="p-4 space-y-3 bg-white border-b border-gray-200">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search buildings..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex gap-2 flex-wrap">
          {filterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`
                px-3 py-1.5 rounded-lg text-sm font-medium transition-all
                ${filter === option.value
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {option.icon} {option.label}
            </button>
          ))}
        </div>
        
        {/* Category Tabs */}
        <div className="flex gap-2 flex-wrap">
          {categoryOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setCategory(option.value)}
              className={`
                px-3 py-1.5 rounded-lg text-sm font-medium transition-all
                ${category === option.value
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {option.icon} {option.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Building Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredBuildings.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p className="text-lg">No buildings found</p>
            <p className="text-sm mt-2">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBuildings.map(buildingType => (
              <BuildingCard
                key={buildingType.type}
                buildingType={buildingType}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Footer Stats */}
      <div className="p-3 bg-gray-100 border-t border-gray-200 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Showing {filteredBuildings.length} buildings</span>
          <span>{buildings.filter(b => b.isConstructed).length} built</span>
        </div>
      </div>
    </div>
  );
};
```

#### 1.2 Enhanced Building Card

Update `src/components/buildings/BuildingCard.tsx`:

```typescript
import React, { useState } from 'react';
import { BuildingType } from '../../types/buildings';
import { useResourceStore } from '../../store/resourceStore';
import { useResearchStore } from '../../store/researchStore';
import { useBuildingStore } from '../../store/buildingStore';

interface BuildingCardProps {
  buildingType: BuildingType;
}

export const BuildingCard: React.FC<BuildingCardProps> = ({ buildingType }) => {
  const [showDetails, setShowDetails] = useState(false);
  
  const canAfford = useResourceStore(state => state.canAfford(buildingType.cost));
  const completedTechs = useResearchStore(state => state.completed);
  const startConstruction = useBuildingStore(state => state.startConstruction);
  
  const isUnlocked = buildingType.requirements.every(req => 
    completedTechs.includes(req)
  );
  
  const handleBuild = () => {
    if (isUnlocked && canAfford) {
      startConstruction(buildingType.type, { x: 0, y: 0 }); // TODO: Proper placement
    }
  };
  
  return (
    <div 
      className={`
        building-card border-2 rounded-lg p-4 transition-all
        ${isUnlocked
          ? 'bg-white border-gray-300 hover:shadow-lg hover:border-blue-400'
          : 'bg-gray-100 border-gray-300 opacity-60'
        }
      `}
    >
      {/* Icon & Name */}
      <div className="flex items-center gap-3 mb-3">
        <span className="text-4xl">{buildingType.icon}</span>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900">{buildingType.name}</h3>
          <span className="text-xs text-gray-500 capitalize">{buildingType.category}</span>
        </div>
        {!isUnlocked && <span className="text-2xl">🔒</span>}
      </div>
      
      {/* Description */}
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {buildingType.description}
      </p>
      
      {/* Production Info */}
      {buildingType.produces && (
        <div className="text-sm text-green-700 mb-2">
          Produces: {buildingType.produces.amount} {buildingType.produces.resource}/s
        </div>
      )}
      
      {/* Cost */}
      <div className="flex gap-2 mb-3 text-xs flex-wrap">
        {Object.entries(buildingType.cost).map(([resource, amount]) => {
          if (amount === 0) return null;
          const has = useResourceStore.getState().resources[resource as any];
          const canAfford = has >= amount;
          return (
            <span 
              key={resource}
              className={canAfford ? 'text-green-600' : 'text-red-600'}
            >
              {amount} {resource}
            </span>
          );
        })}
      </div>
      
      {/* Requirements */}
      {!isUnlocked && buildingType.requirements.length > 0 && (
        <div className="text-xs text-gray-500 mb-3">
          <span className="font-semibold">Requires:</span>
          <div className="mt-1">
            {buildingType.requirements.map(req => (
              <span key={req} className="inline-block bg-gray-200 rounded px-2 py-0.5 mr-1 mb-1">
                {req}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={handleBuild}
          disabled={!isUnlocked || !canAfford}
          className={`
            flex-1 py-2 px-4 rounded font-semibold text-sm transition-all
            ${isUnlocked && canAfford
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          {isUnlocked ? (canAfford ? 'Build' : 'Insufficient Resources') : 'Locked'}
        </button>
        
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm transition-all"
        >
          ℹ️
        </button>
      </div>
      
      {/* Expandable Details */}
      {showDetails && (
        <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-600 space-y-1">
          <div>Construction Time: {buildingType.constructionTime}s</div>
          <div>Health: {buildingType.health}</div>
          {buildingType.storageCapacity && (
            <div>Storage: {buildingType.storageCapacity}</div>
          )}
          {buildingType.housingCapacity && (
            <div>Housing: {buildingType.housingCapacity} villagers</div>
          )}
        </div>
      )}
    </div>
  );
};
```

#### Deliverable
- [ ] Building panel with search and filters
- [ ] Category filtering
- [ ] Enhanced building cards
- [ ] Expandable details

---

### Task 2: Enhanced Villager Panel (2.5 hours)

#### 2.1 Villager Panel with Assignment

Create `src/components/villagers/VillagerPanel.tsx`:

```typescript
import React, { useState, useMemo } from 'react';
import { useVillagerStore } from '../../store/villagerStore';
import { useBuildingStore } from '../../store/buildingStore';
import { VillagerCard } from './VillagerCard';

type VillagerFilter = 'all' | 'assigned' | 'idle';

export const VillagerPanel: React.FC = () => {
  const [filter, setFilter] = useState<VillagerFilter>('all');
  const [sortBy, setSortBy] = useState<'name' | 'skill'>('name');
  
  const villagers = useVillagerStore(state => state.villagers);
  
  const filteredVillagers = useMemo(() => {
    let result = [...villagers];
    
    // Filter
    if (filter === 'assigned') {
      result = result.filter(v => v.assignedBuilding);
    } else if (filter === 'idle') {
      result = result.filter(v => !v.assignedBuilding);
    }
    
    // Sort
    result.sort((a, b) => {
      if (sortBy === 'skill') {
        return b.skill - a.skill;
      }
      return a.name.localeCompare(b.name);
    });
    
    return result;
  }, [villagers, filter, sortBy]);
  
  const idleCount = villagers.filter(v => !v.assignedBuilding).length;
  
  return (
    <div className="villager-panel h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="villager-header bg-gradient-to-r from-green-600 to-teal-600 text-white p-4 shadow-md">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          👥 Villagers
        </h2>
        <p className="text-green-100 text-sm mt-1">
          Manage your population ({villagers.length} total, {idleCount} idle)
        </p>
      </div>
      
      {/* Controls */}
      <div className="p-4 bg-white border-b border-gray-200 space-y-3">
        {/* Filter */}
        <div className="flex gap-2">
          {(['all', 'assigned', 'idle'] as VillagerFilter[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize
                ${filter === f
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {f}
              {f === 'idle' && idleCount > 0 && (
                <span className="ml-2 bg-red-500 text-white rounded-full px-2 py-0.5 text-xs">
                  {idleCount}
                </span>
              )}
            </button>
          ))}
        </div>
        
        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
          >
            <option value="name">Name</option>
            <option value="skill">Skill Level</option>
          </select>
        </div>
      </div>
      
      {/* Villager List */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredVillagers.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p className="text-lg">No villagers found</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredVillagers.map(villager => (
              <VillagerCard key={villager.id} villager={villager} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
```

#### 2.2 Villager Card Component

Create `src/components/villagers/VillagerCard.tsx`:

```typescript
import React, { useState } from 'react';
import { Villager } from '../../types/villagers';
import { useVillagerStore } from '../../store/villagerStore';
import { useBuildingStore } from '../../store/buildingStore';

interface VillagerCardProps {
  villager: Villager;
}

export const VillagerCard: React.FC<VillagerCardProps> = ({ villager }) => {
  const [showAssign, setShowAssign] = useState(false);
  
  const assignVillager = useVillagerStore(state => state.assignVillager);
  const unassignVillager = useVillagerStore(state => state.unassignVillager);
  const buildings = useBuildingStore(state => state.buildings);
  
  const availableBuildings = buildings.filter(b => 
    b.isConstructed && 
    (!b.maxWorkers || (b.assignedVillagers?.length || 0) < b.maxWorkers)
  );
  
  const assignedBuilding = villager.assignedBuilding
    ? buildings.find(b => b.id === villager.assignedBuilding)
    : null;
  
  const handleAssign = (buildingId: string) => {
    assignVillager(villager.id, buildingId);
    setShowAssign(false);
  };
  
  const handleUnassign = () => {
    if (villager.assignedBuilding) {
      unassignVillager(villager.id);
    }
  };
  
  return (
    <div className="villager-card bg-white border border-gray-300 rounded-lg p-3 hover:shadow-md transition-all">
      <div className="flex items-center justify-between">
        {/* Villager Info */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">👤</span>
          <div>
            <h4 className="font-semibold text-gray-900">{villager.name}</h4>
            <div className="text-xs text-gray-500">
              Skill: {(villager.skill * 100).toFixed(0)}%
            </div>
          </div>
        </div>
        
        {/* Assignment Status */}
        <div className="flex items-center gap-2">
          {assignedBuilding ? (
            <>
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                Working at {assignedBuilding.type}
              </span>
              <button
                onClick={handleUnassign}
                className="text-xs text-red-600 hover:bg-red-50 px-2 py-1 rounded"
              >
                Unassign
              </button>
            </>
          ) : (
            <button
              onClick={() => setShowAssign(!showAssign)}
              className="text-xs bg-blue-600 text-white hover:bg-blue-700 px-3 py-1 rounded"
            >
              Assign
            </button>
          )}
        </div>
      </div>
      
      {/* Assignment Dropdown */}
      {showAssign && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-600 mb-2">Assign to building:</p>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {availableBuildings.length === 0 ? (
              <p className="text-xs text-gray-500 italic">No available buildings</p>
            ) : (
              availableBuildings.map(building => (
                <button
                  key={building.id}
                  onClick={() => handleAssign(building.id)}
                  className="w-full text-left px-3 py-2 text-xs bg-gray-50 hover:bg-blue-50 rounded flex items-center justify-between"
                >
                  <span>{building.type}</span>
                  <span className="text-gray-500">
                    {building.assignedVillagers?.length || 0}/{building.maxWorkers || '∞'}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
```

#### Deliverable
- [ ] Villager panel with filters
- [ ] Sort by name or skill
- [ ] Quick assignment interface
- [ ] Idle villager warnings

---

### Task 3: Collapsible Panel System (2 hours)

#### 3.1 Create Panel Container

Create `src/components/ui/CollapsiblePanel.tsx`:

```typescript
import React, { useState } from 'react';

interface CollapsiblePanelProps {
  title: string;
  icon?: string;
  defaultExpanded?: boolean;
  children: React.ReactNode;
  headerColor?: string;
}

export const CollapsiblePanel: React.FC<CollapsiblePanelProps> = ({
  title,
  icon,
  defaultExpanded = true,
  children,
  headerColor = 'bg-gray-700'
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  return (
    <div className="collapsible-panel bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          w-full px-4 py-3 flex items-center justify-between
          ${headerColor} text-white
          hover:opacity-90 transition-opacity
        `}
      >
        <span className="flex items-center gap-2 font-semibold">
          {icon && <span>{icon}</span>}
          <span>{title}</span>
        </span>
        <span className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      
      {/* Content */}
      <div 
        className={`
          transition-all duration-300 ease-in-out
          ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}
        `}
      >
        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
};
```

#### 3.2 Update Panels to Use Collapsible

Example usage in main game view:

```typescript
import { CollapsiblePanel } from './components/ui/CollapsiblePanel';

export const GameView: React.FC = () => {
  return (
    <div className="game-view">
      <div className="panels-container space-y-4 p-4">
        <CollapsiblePanel title="Buildings" icon="🏗️" headerColor="bg-blue-600">
          <BuildingPanel />
        </CollapsiblePanel>
        
        <CollapsiblePanel title="Villagers" icon="👥" headerColor="bg-green-600">
          <VillagerPanel />
        </CollapsiblePanel>
        
        <CollapsiblePanel title="Research" icon="🔬" headerColor="bg-purple-600">
          <ResearchPanel />
        </CollapsiblePanel>
      </div>
    </div>
  );
};
```

#### Deliverable
- [ ] Collapsible panel component
- [ ] Smooth expand/collapse animations
- [ ] Persistent expand state (optional)

---

### Task 4: Final Polish & Testing (1 hour)

#### 4.1 Add Panel Transitions

Add to `src/index.css`:

```css
/* Panel Transitions */
.panel-enter {
  opacity: 0;
  transform: translateY(-10px);
}

.panel-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 300ms, transform 300ms;
}

.panel-exit {
  opacity: 1;
}

.panel-exit-active {
  opacity: 0;
  transition: opacity 200ms;
}
```

#### 4.2 Test All Panels

- [ ] Building panel search works
- [ ] Building filters functional
- [ ] Villager assignment works
- [ ] Collapsible panels work
- [ ] Mobile responsive
- [ ] No performance issues

#### Deliverable
- [ ] All panels polished
- [ ] Smooth animations
- [ ] No bugs

---

## 🎯 End-of-Day Checklist

### Functionality
- [ ] Building panel enhanced
- [ ] Villager panel enhanced
- [ ] Search and filters working
- [ ] Collapsible panels functional
- [ ] All interactions smooth

### UI/UX
- [ ] Modern, consistent design
- [ ] Intuitive navigation
- [ ] Smooth animations
- [ ] Mobile responsive

### Code Quality
- [ ] No TypeScript errors
- [ ] Reusable components
- [ ] Clean code

### Documentation
- [ ] CHECKLIST.md updated
- [ ] Commit with message

---

## 🎯 Success Criteria

Day 8 complete when:
- ✅ All panels enhanced and functional
- ✅ Search and filters working
- ✅ Smooth user experience
- ✅ Mobile responsive
- ✅ Professional appearance

---

## 📚 References

**Files Created**:
- `src/components/buildings/BuildingPanel.tsx`
- `src/components/villagers/VillagerPanel.tsx`
- `src/components/villagers/VillagerCard.tsx`
- `src/components/ui/CollapsiblePanel.tsx`

**Next Day Preview**: Day 9 - Animations & Micro-interactions

---

**Time to enhance those panels!** 📋✨
