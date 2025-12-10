# Issue 002: Missing User Profile & Game Settings (FEATURE_001)

## 🚨 Severity: HIGH

## 📋 Feature Reference
**FEATURE_001_Core_Architecture** - Global Store Model

## 🔍 Issue Description

The `gameStore.ts` is severely under-implemented. According to FEATURE_001 specifications, the GameState should contain:
- User profile information
- Village data reference
- Game settings (sound, music, notifications, language)
- Last save time

**Current Implementation** only has `lastSaveTime`.

### What's Missing:

1. **No User Profile Management**
   ```typescript
   // Spec requires:
   interface UserProfile {
     uid: string;
     email: string; // or null if anonymous
     displayName: string;
     createdAt: number;
   }
   
   // Currently: Nothing
   ```

2. **No Game Settings**
   ```typescript
   // Spec requires:
   interface GameSettings {
     soundEnabled: boolean;
     musicEnabled: boolean;
     notificationsEnabled: boolean;
     language: 'fr' | 'en';
   }
   
   // Currently: Nothing
   ```

3. **No Village Reference**
   - No central tracking of which village/save file is active
   - Important for multi-save support (future feature)

## 📍 Affected Files

- `/src/store/gameStore.ts` - Almost empty, needs full implementation

## 🎯 Expected Implementation

The gameStore should be the **central orchestrator** of the application state:

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface UserProfile {
    uid: string;
    email: string | null;
    displayName: string;
    createdAt: number;
}

interface GameSettings {
    soundEnabled: boolean;
    musicEnabled: boolean;
    notificationsEnabled: boolean;
    language: 'fr' | 'en';
}

interface GameState {
    // User data
    user: UserProfile | null;
    setUser: (user: UserProfile | null) => void;
    
    // Settings
    settings: GameSettings;
    updateSettings: (settings: Partial<GameSettings>) => void;
    
    // Save management
    lastSaveTime: number;
    setLastSaveTime: (time: number) => void;
    lastCloudSyncTime: number;
    setLastCloudSyncTime: (time: number) => void;
    
    // Connection status
    isOnline: boolean;
    setOnline: (status: boolean) => void;
    
    // Game metadata
    villageId: string | null;
    villageName: string;
    setVillageName: (name: string) => void;
}

const DEFAULT_SETTINGS: GameSettings = {
    soundEnabled: true,
    musicEnabled: true,
    notificationsEnabled: true,
    language: 'en',
};

export const useGameStore = create<GameState>()(
    devtools(
        persist(
            (set) => ({
                user: null,
                setUser: (user) => set({ user }),
                
                settings: DEFAULT_SETTINGS,
                updateSettings: (newSettings) => 
                    set((state) => ({
                        settings: { ...state.settings, ...newSettings }
                    })),
                
                lastSaveTime: Date.now(),
                setLastSaveTime: (time) => set({ lastSaveTime: time }),
                
                lastCloudSyncTime: 0,
                setLastCloudSyncTime: (time) => set({ lastCloudSyncTime: time }),
                
                isOnline: navigator.onLine,
                setOnline: (status) => set({ isOnline: status }),
                
                villageId: null,
                villageName: 'My Village',
                setVillageName: (name) => set({ villageName: name }),
            }),
            {
                name: 'village-idle-game',
                // Don't persist connection status
                partialize: (state) => ({
                    user: state.user,
                    settings: state.settings,
                    lastSaveTime: state.lastSaveTime,
                    lastCloudSyncTime: state.lastCloudSyncTime,
                    villageId: state.villageId,
                    villageName: state.villageName,
                }),
            }
        )
    )
);
```

## 💡 Recommendation

### Step 1: Expand gameStore.ts
Implement the full GameState interface as shown above.

### Step 2: Integrate with Firebase Auth
When user signs in (even anonymously), populate the user profile:

```typescript
// In firebase.ts or auth setup
import { useGameStore } from '../store/gameStore';

auth.onAuthStateChanged((user) => {
    if (user) {
        useGameStore.getState().setUser({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || 'Villager',
            createdAt: user.metadata.creationTime 
                ? new Date(user.metadata.creationTime).getTime() 
                : Date.now(),
        });
    } else {
        useGameStore.getState().setUser(null);
    }
});
```

### Step 3: Create Settings Panel UI
Add a settings menu (cog icon in NavBar) to toggle:
- Sound effects
- Background music
- Push notifications
- Language (EN/FR)

### Step 4: Connect Online/Offline Detection
```typescript
// In App.tsx or main.tsx
useEffect(() => {
    const handleOnline = () => useGameStore.getState().setOnline(true);
    const handleOffline = () => useGameStore.getState().setOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
    };
}, []);
```

## 🧪 Acceptance Criteria

Per FEATURE_001:
- ✅ User profile is tracked (uid, displayName, email, createdAt)
- ❌ Settings persist across sessions (currently missing)
- ❌ Language switching works (no i18n setup yet)
- ❌ Sound/music toggles work (no audio system yet)

## 📊 Impact Assessment

**Blocking**: Medium - Game works without this, but user experience suffers
**Workaround**: None for settings, users can't customize experience
**User Impact**: Medium - No personalization, no audio controls

## 🔗 Related Issues
- ISSUE_001 (Firebase integration needed for user profile sync)
- ISSUE_009 (UI for settings panel missing)
