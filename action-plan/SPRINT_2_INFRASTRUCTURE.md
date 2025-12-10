# ⚡ Sprint 2: Infrastructure & Polish (Week 2)

**Duration**: 5 days  
**Goal**: Production-ready infrastructure with cloud persistence  
**Team Size**: 2-3 developers (1-2 Senior, 1 Mid)

**⚠️ PREREQUISITE**: Project owner must complete Firebase setup first! See [EXTERNAL_ACTIONS_REQUIRED.md](./EXTERNAL_ACTIONS_REQUIRED.md)

---

## 📋 Sprint Overview

| Issue | Priority | Effort | Assignee | Blocks |
|-------|----------|--------|----------|--------|
| [ISSUE_001](../code-review/ISSUE_001_missing_firebase_implementation.md) | 🔴 Critical | 2-3d | Senior A | Production |
| [ISSUE_005](../code-review/ISSUE_005_resource_limit_circular_dependency.md) | 🟡 High | 1d | Senior B | Tech debt |
| [ISSUE_002](../code-review/ISSUE_002_missing_user_settings_gamestate.md) | 🟢 Medium | 1d | Mid | UX |

**Total Effort**: ~5 days  
**Parallel Work**: Yes (ISSUE_005 and ISSUE_002 can run parallel to ISSUE_001)

---

## 🚨 Pre-Sprint Checklist

### Before Starting Sprint 2:
- [ ] Sprint 1 complete and tested
- [ ] **Firebase project created** by project owner
- [ ] **`.env.local` file configured** with real credentials
- [ ] Firebase Authentication enabled (Anonymous + Email/Password)
- [ ] Firestore database created
- [ ] Team has access to Firebase console
- [ ] Tested: `npm run dev` works with new Firebase config

**IF NOT COMPLETE**: Developers cannot start ISSUE_001. Work on ISSUE_005 and ISSUE_002 instead.

---

## 📅 Day-by-Day Plan

### Day 1 (Monday)

#### Morning: Sprint Kickoff & Verification
- [ ] Verify Firebase setup complete
- [ ] Test Firebase connection works
- [ ] Assign tasks
- [ ] Create feature branches

#### Senior A: Start ISSUE_001 (Firebase Integration)
**Time**: 2-3 days  
**Branch**: `feat/issue-001-firebase-persistence`

**Day 1 Tasks** (6-8 hours):

1. **Create Firebase Sync Module** (`src/lib/firebaseSync.ts`):
```typescript
import { db, auth } from './firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useGameStore } from '../store/gameStore';
import { useResourceStore } from '../store/resourceStore';
import { useBuildingStore } from '../store/buildingStore';
import { useVillagerStore } from '../store/villagerStore';
import { useGridStore } from '../store/gridStore';
import { useResearchStore } from '../store/researchStore';

export interface GameSaveData {
  game: ReturnType<typeof useGameStore.getState>;
  resources: ReturnType<typeof useResourceStore.getState>;
  buildings: ReturnType<typeof useBuildingStore.getState>;
  villagers: ReturnType<typeof useVillagerStore.getState>;
  grid: ReturnType<typeof useGridStore.getState>;
  research: ReturnType<typeof useResearchStore.getState>;
  lastSaveTime: number;
  version: string; // For migration handling
}

/**
 * Save entire game state to Firestore
 */
export async function saveGameToCloud(): Promise<{
  success: boolean;
  error?: string;
}> {
  const userId = auth.currentUser?.uid;
  
  if (!userId) {
    return { success: false, error: 'Not authenticated' };
  }
  
  try {
    const saveData: GameSaveData = {
      game: useGameStore.getState(),
      resources: useResourceStore.getState(),
      buildings: useBuildingStore.getState(),
      villagers: useVillagerStore.getState(),
      grid: useGridStore.getState(),
      research: useResearchStore.getState(),
      lastSaveTime: Date.now(),
      version: '1.0.0',
    };
    
    await setDoc(doc(db, 'saves', userId), {
      ...saveData,
      updatedAt: serverTimestamp(),
    });
    
    useGameStore.getState().setLastSaveTime(Date.now());
    
    console.log('✅ Game saved to cloud successfully');
    return { success: true };
    
  } catch (error) {
    console.error('❌ Failed to save game:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Load game state from Firestore
 */
export async function loadGameFromCloud(): Promise<{
  success: boolean;
  data?: GameSaveData;
  error?: string;
}> {
  const userId = auth.currentUser?.uid;
  
  if (!userId) {
    return { success: false, error: 'Not authenticated' };
  }
  
  try {
    const docRef = doc(db, 'saves', userId);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      console.log('ℹ️ No cloud save found');
      return { success: false, error: 'No save found' };
    }
    
    const data = docSnap.data() as GameSaveData;
    
    console.log('✅ Game loaded from cloud successfully');
    return { success: true, data };
    
  } catch (error) {
    console.error('❌ Failed to load game:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Restore game state from save data
 */
export function restoreGameState(saveData: GameSaveData): void {
  try {
    // Restore each store
    useGameStore.setState(saveData.game);
    useResourceStore.setState(saveData.resources);
    useBuildingStore.setState(saveData.buildings);
    useVillagerStore.setState(saveData.villagers);
    useGridStore.setState(saveData.grid);
    useResearchStore.setState(saveData.research);
    
    console.log('✅ Game state restored');
  } catch (error) {
    console.error('❌ Failed to restore game state:', error);
    throw error;
  }
}

/**
 * Handle conflict between local and cloud saves
 */
export async function resolveConflict(): Promise<'local' | 'cloud' | 'cancel'> {
  const localTime = useGameStore.getState().lastSaveTime;
  const cloudResult = await loadGameFromCloud();
  
  if (!cloudResult.success || !cloudResult.data) {
    return 'local'; // No cloud save, use local
  }
  
  const cloudTime = cloudResult.data.lastSaveTime;
  
  if (Math.abs(cloudTime - localTime) < 5000) {
    // Less than 5 seconds difference, use most recent
    return cloudTime > localTime ? 'cloud' : 'local';
  }
  
  // Significant difference, ask user
  const choice = window.confirm(
    `Found cloud save from ${new Date(cloudTime).toLocaleString()}.\n` +
    `Local save from ${new Date(localTime).toLocaleString()}.\n\n` +
    `Use cloud save? (Cancel to use local save)`
  );
  
  return choice ? 'cloud' : 'local';
}
```

2. **Update Game Store** (`src/store/gameStore.ts`):
```typescript
interface GameState {
  lastSaveTime: number;
  settings: GameSettings; // From Sprint 1 (ISSUE_007)
  isSyncing: boolean; // NEW
  lastSyncError: string | null; // NEW
}

// Add actions:
setLastSaveTime: (time: number) => set({ lastSaveTime: time }),
setSyncing: (isSyncing: boolean) => set({ isSyncing }),
setSyncError: (error: string | null) => set({ lastSyncError: error }),
```

**End of Day 1**: Core sync functions created, ready for integration

---

#### Senior B: Start ISSUE_005 (Circular Dependency)
**Time**: 1 day  
**Branch**: `refactor/issue-005-remove-circular-deps`

**Full Day Tasks**:

1. **Analyze Current Implementation** (`src/store/resourceStore.ts`):

Find the problematic code:
```typescript
// Current BAD implementation:
getLimits: async () => {
  const { default: getBuildingLimits } = await import('./buildingStore');
  return getBuildingLimits();
}
```

2. **Create Resource Limit Calculator** (`src/utils/resourceLimitUtils.ts` - new file):
```typescript
import type { Building } from '../types/building';
import { getBuildingDefinition } from '../config/buildings';
import type { ResourceType } from '../types/resources';

/**
 * Calculate total storage capacity for a resource type
 * Pure function - no store imports!
 */
export function calculateStorageCapacity(
  buildings: Building[],
  resourceType: ResourceType
): number {
  let capacity = 100; // Base storage
  
  for (const building of buildings) {
    const definition = getBuildingDefinition(building.type);
    const levelStats = definition.levels[building.level];
    
    // Buildings with storageCapacity (warehouse, silo, etc.)
    if (levelStats.storageCapacity) {
      capacity += levelStats.storageCapacity;
    }
  }
  
  return capacity;
}

/**
 * Calculate limits for all resource types
 */
export function calculateAllResourceLimits(
  buildings: Building[]
): Record<ResourceType, number> {
  const resourceTypes: ResourceType[] = [
    'gold', 'food', 'wood', 'stone', 'wheat', 'bread', 'planks', 'iron', 'tools'
  ];
  
  const limits: Partial<Record<ResourceType, number>> = {};
  
  for (const resourceType of resourceTypes) {
    limits[resourceType] = calculateStorageCapacity(buildings, resourceType);
  }
  
  return limits as Record<ResourceType, number>;
}
```

3. **Update Resource Store** (`src/store/resourceStore.ts`):
```typescript
import { calculateAllResourceLimits } from '../utils/resourceLimitUtils';

interface ResourceState {
  inventory: Record<ResourceType, number>;
  // Remove getLimits action, add computed property instead
}

// Remove async getLimits action, add:
// This will be called from components when needed
export function getResourceLimits(): Record<ResourceType, number> {
  const { buildings } = useBuildingStore.getState();
  return calculateAllResourceLimits(Object.values(buildings));
}
```

4. **Update Components Using getLimits**:

Find all uses:
```bash
grep -r "getLimits" src/
```

Replace with:
```typescript
// Before:
const limits = await resourceStore.getLimits();

// After:
import { getResourceLimits } from '../store/resourceStore';
const limits = getResourceLimits();
```

5. **Verify No Circular Dependencies**:
```bash
npx madge --circular src/
```

Should return: "No circular dependencies found!"

**Testing**:
- [ ] Build succeeds
- [ ] Resource limits still calculate correctly
- [ ] No circular dependency warnings
- [ ] Storage buildings still increase limits

**PR Title**: `refactor: Remove circular dependency in resource limits (ISSUE_005)`

---

### Day 2 (Tuesday)

#### Senior A: Continue ISSUE_001 (Auto-Save Hook)
**Time**: 8 hours

3. **Implement Auto-Save Hook** (`src/hooks/useAutoSave.ts`):
```typescript
import { useEffect, useRef, useState } from 'react';
import { saveGameToCloud } from '../lib/firebaseSync';
import { useGameStore } from '../store/gameStore';
import { auth } from '../lib/firebase';

/**
 * Auto-save hook - saves game to cloud every N seconds
 */
export function useAutoSave(intervalMs: number = 30000) {
  const [lastSaveStatus, setLastSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const setSyncing = useGameStore(state => state.setSyncing);
  const setSyncError = useGameStore(state => state.setSyncError);
  
  useEffect(() => {
    // Only auto-save if user is authenticated
    const user = auth.currentUser;
    if (!user) {
      console.log('ℹ️ Auto-save disabled (not authenticated)');
      return;
    }
    
    console.log(`🔄 Auto-save enabled (every ${intervalMs / 1000}s)`);
    
    const doAutoSave = async () => {
      setLastSaveStatus('saving');
      setSyncing(true);
      
      const result = await saveGameToCloud();
      
      if (result.success) {
        setLastSaveStatus('success');
        setSyncError(null);
        console.log('✅ Auto-save successful');
      } else {
        setLastSaveStatus('error');
        setSyncError(result.error || 'Unknown error');
        console.error('❌ Auto-save failed:', result.error);
      }
      
      setSyncing(false);
      
      // Reset status after 3 seconds
      setTimeout(() => setLastSaveStatus('idle'), 3000);
    };
    
    // Initial save after 10 seconds
    const initialTimeout = setTimeout(doAutoSave, 10000);
    
    // Recurring saves
    intervalRef.current = setInterval(doAutoSave, intervalMs);
    
    return () => {
      clearTimeout(initialTimeout);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [intervalMs, setSyncing, setSyncError]);
  
  // Manual save function
  const manualSave = async () => {
    setLastSaveStatus('saving');
    setSyncing(true);
    
    const result = await saveGameToCloud();
    
    setSyncing(false);
    
    if (result.success) {
      setLastSaveStatus('success');
      setSyncError(null);
    } else {
      setLastSaveStatus('error');
      setSyncError(result.error || 'Unknown error');
    }
    
    setTimeout(() => setLastSaveStatus('idle'), 3000);
    
    return result;
  };
  
  return {
    lastSaveStatus,
    manualSave,
  };
}
```

4. **Integrate Auto-Save in App** (`src/App.tsx`):
```typescript
import { useAutoSave } from './hooks/useAutoSave';
import { useEffect, useState } from 'react';
import { loadGameFromCloud, restoreGameState, resolveConflict } from './lib/firebaseSync';
import { auth } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

function App() {
  const [isLoadingGame, setIsLoadingGame] = useState(true);
  const { lastSaveStatus, manualSave } = useAutoSave(30000); // 30 seconds
  
  // Load game on mount
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log('✅ User authenticated:', user.uid);
        
        // Resolve conflict between local and cloud save
        const choice = await resolveConflict();
        
        if (choice === 'cloud') {
          const result = await loadGameFromCloud();
          if (result.success && result.data) {
            restoreGameState(result.data);
            console.log('✅ Loaded cloud save');
          }
        } else {
          console.log('ℹ️ Using local save');
        }
      } else {
        console.log('ℹ️ No user authenticated, using local save only');
      }
      
      setIsLoadingGame(false);
    });
    
    return () => unsubscribe();
  }, []);
  
  if (isLoadingGame) {
    return (
      <div className="loading-screen">
        <h1>Loading Village Idle...</h1>
        <p>Please wait...</p>
      </div>
    );
  }
  
  return (
    <>
      {/* Existing components */}
      
      {/* Save status indicator */}
      {lastSaveStatus !== 'idle' && (
        <div className="save-status">
          {lastSaveStatus === 'saving' && '💾 Saving...'}
          {lastSaveStatus === 'success' && '✅ Saved'}
          {lastSaveStatus === 'error' && '❌ Save failed'}
        </div>
      )}
    </>
  );
}
```

**Testing Day 2**:
- [ ] App loads without errors
- [ ] Game state saves to Firestore every 30s
- [ ] Check Firestore console to see save data
- [ ] Close and reopen app
- [ ] Game state restores correctly

**End of Day 2**: Auto-save working, conflict resolution basic implementation

---

#### Mid Dev: Start ISSUE_002 (Game Settings)
**Time**: 1 day  
**Branch**: `feat/issue-002-game-settings`

**Day 2 Tasks** (8 hours):

1. **Extend GameSettings Interface** (`src/types/settings.ts` - new file):
```typescript
export interface GameSettings {
  // Audio
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number; // 0-100
  musicVolume: number; // 0-100
  
  // Notifications
  notificationsEnabled: boolean;
  showProductionNotifications: boolean;
  showResearchNotifications: boolean;
  showVillagerNotifications: boolean;
  
  // Gameplay
  autoAssignVillagers: boolean;
  pauseOnLowResources: boolean;
  confirmBuildingDemolition: boolean;
  
  // Display
  language: 'en' | 'fr';
  theme: 'light' | 'dark' | 'auto';
  showFPS: boolean;
  showDebugInfo: boolean;
  
  // Debug (from Sprint 1)
  debug: {
    disableScheduleChecks: boolean;
    disableResourceConsumption: boolean;
    unlockAllBuildings: boolean;
    fastProduction: boolean;
    godMode: boolean;
  };
}

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  soundVolume: 70,
  musicVolume: 50,
  
  notificationsEnabled: true,
  showProductionNotifications: false, // Can be spammy
  showResearchNotifications: true,
  showVillagerNotifications: true,
  
  autoAssignVillagers: false,
  pauseOnLowResources: false,
  confirmBuildingDemolition: true,
  
  language: 'en',
  theme: 'dark',
  showFPS: false,
  showDebugInfo: false,
  
  debug: {
    disableScheduleChecks: false,
    disableResourceConsumption: false,
    unlockAllBuildings: false,
    fastProduction: false,
    godMode: false,
  },
};
```

2. **Update Game Store** (`src/store/gameStore.ts`):
```typescript
import { DEFAULT_SETTINGS, GameSettings } from '../types/settings';

interface GameState {
  lastSaveTime: number;
  settings: GameSettings;
  isSyncing: boolean;
  lastSyncError: string | null;
}

const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      lastSaveTime: 0,
      settings: DEFAULT_SETTINGS,
      isSyncing: false,
      lastSyncError: null,
      
      setLastSaveTime: (time: number) => set({ lastSaveTime: time }),
      setSyncing: (isSyncing: boolean) => set({ isSyncing }),
      setSyncError: (error: string | null) => set({ lastSyncError: error }),
      
      // Settings actions
      updateSettings: (partial: Partial<GameSettings>) => {
        set(state => ({
          settings: { ...state.settings, ...partial }
        }));
      },
      
      toggleSetting: (key: keyof GameSettings) => {
        set(state => ({
          settings: {
            ...state.settings,
            [key]: !state.settings[key]
          }
        }));
      },
      
      updateDebugSetting: (key: keyof GameSettings['debug'], value: boolean) => {
        set(state => ({
          settings: {
            ...state.settings,
            debug: {
              ...state.settings.debug,
              [key]: value
            }
          }
        }));
      },
      
      resetSettings: () => set({ settings: DEFAULT_SETTINGS }),
    }),
    {
      name: 'village-idle-game',
    }
  )
);
```

3. **Create Settings UI** (`src/components/ui/SettingsPanel.tsx`):
```typescript
import { useGameStore } from '../../store/gameStore';
import { useState } from 'react';

export function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const settings = useGameStore(state => state.settings);
  const updateSettings = useGameStore(state => state.updateSettings);
  const toggleSetting = useGameStore(state => state.toggleSetting);
  const resetSettings = useGameStore(state => state.resetSettings);
  
  if (!isOpen) {
    return (
      <button 
        className="settings-button"
        onClick={() => setIsOpen(true)}
        title="Settings"
      >
        ⚙️
      </button>
    );
  }
  
  return (
    <div className="settings-modal">
      <div className="settings-panel">
        <div className="settings-header">
          <h2>⚙️ Settings</h2>
          <button onClick={() => setIsOpen(false)}>✖️</button>
        </div>
        
        <div className="settings-content">
          {/* Audio Settings */}
          <section>
            <h3>🔊 Audio</h3>
            <label>
              <input 
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={() => toggleSetting('soundEnabled')}
              />
              Sound Effects
            </label>
            
            <label>
              Sound Volume: {settings.soundVolume}%
              <input
                type="range"
                min="0"
                max="100"
                value={settings.soundVolume}
                onChange={(e) => updateSettings({ soundVolume: Number(e.target.value) })}
                disabled={!settings.soundEnabled}
              />
            </label>
            
            <label>
              <input 
                type="checkbox"
                checked={settings.musicEnabled}
                onChange={() => toggleSetting('musicEnabled')}
              />
              Background Music
            </label>
            
            <label>
              Music Volume: {settings.musicVolume}%
              <input
                type="range"
                min="0"
                max="100"
                value={settings.musicVolume}
                onChange={(e) => updateSettings({ musicVolume: Number(e.target.value) })}
                disabled={!settings.musicEnabled}
              />
            </label>
          </section>
          
          {/* Notification Settings */}
          <section>
            <h3>🔔 Notifications</h3>
            <label>
              <input 
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={() => toggleSetting('notificationsEnabled')}
              />
              Enable Notifications
            </label>
            
            <label>
              <input 
                type="checkbox"
                checked={settings.showResearchNotifications}
                onChange={() => toggleSetting('showResearchNotifications')}
                disabled={!settings.notificationsEnabled}
              />
              Research Complete
            </label>
            
            <label>
              <input 
                type="checkbox"
                checked={settings.showVillagerNotifications}
                onChange={() => toggleSetting('showVillagerNotifications')}
                disabled={!settings.notificationsEnabled}
              />
              Villager Events
            </label>
            
            <label>
              <input 
                type="checkbox"
                checked={settings.showProductionNotifications}
                onChange={() => toggleSetting('showProductionNotifications')}
                disabled={!settings.notificationsEnabled}
              />
              Production Notifications
            </label>
          </section>
          
          {/* Gameplay Settings */}
          <section>
            <h3>🎮 Gameplay</h3>
            <label>
              <input 
                type="checkbox"
                checked={settings.autoAssignVillagers}
                onChange={() => toggleSetting('autoAssignVillagers')}
              />
              Auto-Assign Villagers
            </label>
            
            <label>
              <input 
                type="checkbox"
                checked={settings.confirmBuildingDemolition}
                onChange={() => toggleSetting('confirmBuildingDemolition')}
              />
              Confirm Building Demolition
            </label>
          </section>
          
          {/* Display Settings */}
          <section>
            <h3>🎨 Display</h3>
            <label>
              Language:
              <select
                value={settings.language}
                onChange={(e) => updateSettings({ language: e.target.value as 'en' | 'fr' })}
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </label>
            
            <label>
              Theme:
              <select
                value={settings.theme}
                onChange={(e) => updateSettings({ theme: e.target.value as any })}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto</option>
              </select>
            </label>
            
            <label>
              <input 
                type="checkbox"
                checked={settings.showFPS}
                onChange={() => toggleSetting('showFPS')}
              />
              Show FPS Counter
            </label>
          </section>
          
          {/* Reset */}
          <section>
            <button 
              className="btn-danger"
              onClick={() => {
                if (window.confirm('Reset all settings to default?')) {
                  resetSettings();
                }
              }}
            >
              🔄 Reset to Defaults
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
```

**End of Day 2**: Settings UI complete, integrated with store

---

### Day 3 (Wednesday)

#### Senior A: Continue ISSUE_001 (UI Integration)
**Time**: 8 hours

5. **Create Save Status Component** (`src/components/ui/SaveStatus.tsx`):
```typescript
import { useGameStore } from '../../store/gameStore';

export function SaveStatus() {
  const isSyncing = useGameStore(state => state.isSyncing);
  const lastSyncError = useGameStore(state => state.lastSyncError);
  const lastSaveTime = useGameStore(state => state.lastSaveTime);
  
  const timeSinceLastSave = Date.now() - lastSaveTime;
  const minutesAgo = Math.floor(timeSinceLastSave / 60000);
  
  return (
    <div className="save-status">
      {isSyncing && (
        <div className="status-item syncing">
          <span className="icon">💾</span>
          <span>Saving...</span>
        </div>
      )}
      
      {!isSyncing && !lastSyncError && lastSaveTime > 0 && (
        <div className="status-item success">
          <span className="icon">✅</span>
          <span>
            {minutesAgo === 0 ? 'Saved just now' : `Saved ${minutesAgo}m ago`}
          </span>
        </div>
      )}
      
      {lastSyncError && (
        <div className="status-item error" title={lastSyncError}>
          <span className="icon">❌</span>
          <span>Save failed</span>
        </div>
      )}
    </div>
  );
}
```

6. **Add Manual Save Button** (`src/components/hud/HUD.tsx`):
```typescript
import { saveGameToCloud } from '../../lib/firebaseSync';
import { useState } from 'react';

function HUD() {
  const [isSaving, setIsSaving] = useState(false);
  
  const handleManualSave = async () => {
    setIsSaving(true);
    const result = await saveGameToCloud();
    
    if (result.success) {
      // Show success toast
      window.dispatchEvent(new CustomEvent('game-notification', {
        detail: { message: 'Game saved successfully', type: 'success' }
      }));
    } else {
      // Show error toast
      window.dispatchEvent(new CustomEvent('game-notification', {
        detail: { message: `Save failed: ${result.error}`, type: 'error' }
      }));
    }
    
    setIsSaving(false);
  };
  
  return (
    <div className="hud">
      {/* Existing HUD elements */}
      
      <button 
        onClick={handleManualSave}
        disabled={isSaving}
        title="Save game now"
      >
        {isSaving ? '💾 Saving...' : '💾 Save'}
      </button>
      
      <SaveStatus />
    </div>
  );
}
```

7. **Final Integration Testing**:
- [ ] Game auto-saves every 30 seconds
- [ ] Manual save button works
- [ ] Save status shows correctly
- [ ] Close and reopen: game restores
- [ ] Works across browser tabs
- [ ] Conflict resolution works

**PR Title**: `feat: Implement Firebase cloud save/load (ISSUE_001)`

---

#### Mid Dev: Finish ISSUE_002 (Settings Integration)
**Time**: 4 hours

4. **Apply Settings to Game**:

Update components to respect settings:

```typescript
// In notification system:
const settings = useGameStore(state => state.settings);

function showNotification(message: string, type: 'production' | 'research' | 'villager') {
  if (!settings.notificationsEnabled) return;
  
  if (type === 'production' && !settings.showProductionNotifications) return;
  if (type === 'research' && !settings.showResearchNotifications) return;
  if (type === 'villager' && !settings.showVillagerNotifications) return;
  
  // Show notification
}

// In building demolition:
const settings = useGameStore(state => state.settings);

function demolishBuilding(id: string) {
  if (settings.confirmBuildingDemolition) {
    if (!window.confirm('Are you sure you want to demolish this building?')) {
      return;
    }
  }
  
  // Proceed with demolition
}
```

5. **Final Testing**:
- [ ] All settings save/load correctly
- [ ] Settings persist across sessions
- [ ] Settings apply to gameplay
- [ ] Reset to defaults works
- [ ] No TypeScript errors

**PR Title**: `feat: Add comprehensive game settings (ISSUE_002)`

---

### Days 4-5 (Thursday-Friday)

#### All Developers: Integration Testing & Polish

**Integration Tests**:

1. **Firebase Flow**:
   - [ ] Sign in anonymously
   - [ ] Make changes to game
   - [ ] Wait for auto-save
   - [ ] Check Firestore console for data
   - [ ] Close browser completely
   - [ ] Reopen game
   - [ ] Verify state restored

2. **Settings Flow**:
   - [ ] Change each setting
   - [ ] Verify it applies to gameplay
   - [ ] Save and reload
   - [ ] Verify settings persisted

3. **Error Handling**:
   - [ ] Disconnect internet
   - [ ] Try to save
   - [ ] Verify error shown
   - [ ] Reconnect
   - [ ] Verify auto-save resumes

4. **Edge Cases**:
   - [ ] Multiple tabs open
   - [ ] Very large save files
   - [ ] Corrupted save data (manually test)
   - [ ] First-time user (no save)

**Polish Tasks**:
- [ ] Add loading animations
- [ ] Add success/error toasts
- [ ] Improve error messages
- [ ] Add keyboard shortcuts (Ctrl+S to save)
- [ ] Update documentation

---

## ✅ Sprint 2 Success Criteria

- [ ] Cloud save/load fully functional
- [ ] Auto-save working (30s interval)
- [ ] Conflict resolution working
- [ ] Game settings implemented
- [ ] Settings apply to gameplay
- [ ] No circular dependencies
- [ ] All TypeScript errors resolved
- [ ] Tested on multiple browsers
- [ ] Ready for production deployment

---

## 📊 Sprint 2 Metrics

- **Issues Resolved**: 3
- **Lines Changed**: ~1200-1500
- **Files Modified**: ~20
- **New Files Created**: ~8
- **External Dependencies**: Firebase SDK already installed

---

## 🚀 Next Steps

After Sprint 2:
1. Production deployment preparation
2. Begin Sprint 3 (Enhancement features)
3. Consider adding automated tests
