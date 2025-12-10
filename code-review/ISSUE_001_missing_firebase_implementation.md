# Issue 001: Incomplete Firebase Implementation (FEATURE_001)

## 🚨 Severity: CRITICAL

## 📋 Feature Reference
**FEATURE_001_Core_Architecture** - Section: Firebase Backend/DB Integration

## 🔍 Issue Description

The Firebase implementation is incomplete and only contains placeholder configuration. The core architecture specification requires:
- Functional Firebase Auth
- Firestore database integration for data persistence
- Auto-save functionality with cloud sync
- Conflict resolution between local and cloud saves

### What's Missing:

1. **No Firestore Data Persistence Logic**
   - No functions to save game state to Firestore
   - No functions to load game state from Firestore
   - No sync mechanism between Zustand stores and Firestore

2. **Mock Configuration Only**
   - Current `firebase.ts` uses mock values as defaults
   - No actual Firebase project configured (evident from placeholder values)
   - Warning message in comments: "TODO: Replace with actual Firebase configuration"

3. **No Auto-Save Implementation**
   - Spec requires auto-save every 30 seconds (RG-002)
   - No `useAutoSave` hook implementation found (though file exists)
   - No integration with the `lastSaveTime` in gameStore

4. **No Conflict Resolution**
   - Spec requires handling conflicts between local and cloud saves
   - No timestamp comparison logic
   - No user prompt for choosing between saves

5. **Silent Failure Mode**
   - Firebase errors are caught and logged but user gets no feedback
   - No UI indicator for offline/online status
   - No retry mechanism when connection is restored

## 📍 Affected Files

- `/src/lib/firebase.ts` - Incomplete implementation
- `/src/store/gameStore.ts` - No sync logic
- `/src/hooks/useAutoSave.ts` - File exists but likely incomplete

## 🎯 Expected Implementation (per spec)

### According to FEATURE_001 specifications:

```typescript
// Should exist but doesn't:
interface GameState {
  user: UserProfile | null;
  village: VillageData | null;  // Missing
  settings: GameSettings;        // Partially missing
  lastSaveTime: number;
}

interface UserProfile {
  uid: string;
  email: string; // or null if anonymous
  displayName: string;
  createdAt: number;
}

interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  notificationsEnabled: boolean;
  language: 'fr' | 'en';
}
```

### Required Functions (Not Implemented):
1. `saveGameToFirestore(userId: string, gameState: GameState)` - Save all store data
2. `loadGameFromFirestore(userId: string)` - Load and restore all stores
3. `resolveConflict(localState, cloudState)` - Compare timestamps and resolve
4. Auto-save interval setup in useAutoSave hook

## 💡 Recommendation

### Priority 1: Functional Firebase Setup
1. Create an actual Firebase project (if not done)
2. Add real credentials to `.env` file:
   ```
   VITE_FIREBASE_API_KEY=<actual-key>
   VITE_FIREBASE_AUTH_DOMAIN=<actual-domain>
   VITE_FIREBASE_PROJECT_ID=<actual-project>
   VITE_FIREBASE_STORAGE_BUCKET=<actual-bucket>
   VITE_FIREBASE_MESSAGING_SENDER_ID=<actual-id>
   VITE_FIREBASE_APP_ID=<actual-app-id>
   ```

### Priority 2: Data Persistence Layer
Create `/src/lib/firebaseSync.ts`:
```typescript
import { db, auth } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useGameStore } from '../store/gameStore';
import { useResourceStore } from '../store/resourceStore';
import { useBuildingStore } from '../store/buildingStore';
import { useVillagerStore } from '../store/villagerStore';
import { useGridStore } from '../store/gridStore';
import { useResearchStore } from '../store/researchStore';

export async function saveGameToCloud() {
  const userId = auth.currentUser?.uid;
  if (!userId) return { success: false, error: 'Not authenticated' };

  try {
    const gameData = {
      resources: useResourceStore.getState(),
      buildings: useBuildingStore.getState(),
      villagers: useVillagerStore.getState(),
      grid: useGridStore.getState(),
      research: useResearchStore.getState(),
      lastSaveTime: Date.now(),
    };

    await setDoc(doc(db, 'saves', userId), gameData);
    useGameStore.getState().setLastSaveTime(Date.now());
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
}

export async function loadGameFromCloud() {
  // Implementation...
}

export function setupAutoSave(intervalMs: number = 30000) {
  // Implementation...
}
```

### Priority 3: Auto-Save Hook
Implement `/src/hooks/useAutoSave.ts` properly (currently empty or incomplete)

### Priority 4: UI Indicators
Add connection status indicator in NavBar/HUD showing:
- 🟢 Online & Synced
- 🟡 Online & Pending Sync
- 🔴 Offline Mode

## 🧪 Acceptance Criteria (from spec)

Per FEATURE_001:
```gherkin
GIVEN un utilisateur non connecté
WHEN il lance le jeu pour la première fois
THEN un compte anonyme Firebase est créé silencieusement
AND l'état initial du jeu est chargé

GIVEN un utilisateur jouant hors ligne
WHEN il gagne des ressources et ferme le jeu
THEN sa progression est sauvegardée localement
AND sera synchronisée à la prochaine connexion
```

**Current Status**: ❌ FAILING - Anonymous auth works, but no data persistence or sync

## 📊 Impact Assessment

**Blocking**: Yes, for production deployment
**Workaround**: Zustand persist middleware works for local-only saves
**User Impact**: High - Users lose progress if they switch devices or clear cache

## 🔗 Related Issues
- ISSUE_002 (Missing user settings management)
- ISSUE_003 (No offline mode indicator)
