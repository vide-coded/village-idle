import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface DebugSettings {
    disableScheduleChecks: boolean;
    disableResourceConsumption: boolean;
    unlockAllBuildings: boolean;
    fastProduction: boolean;
    godMode: boolean;
}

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
    
    // Debug
    debug: DebugSettings;
}

interface GameState {
    lastSaveTime: number;
    settings: GameSettings;
    isSyncing: boolean;
    lastSyncError: string | null;
    
    // Actions
    setLastSaveTime: (time: number) => void;
    setSyncing: (isSyncing: boolean) => void;
    setSyncError: (error: string | null) => void;
    updateSettings: (partial: Partial<GameSettings>) => void;
    toggleSetting: (key: keyof Omit<GameSettings, 'debug'>) => void;
    toggleDebugSetting: (key: keyof DebugSettings) => void;
    resetSettings: () => void;
}

const DEFAULT_SETTINGS: GameSettings = {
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
    }
};

export const useGameStore = create<GameState>()(
    devtools(
        persist(
            (set) => ({
                lastSaveTime: Date.now(),
                settings: DEFAULT_SETTINGS,
                isSyncing: false,
                lastSyncError: null,
                
                setLastSaveTime: (time) => set({ lastSaveTime: time }),
                setSyncing: (isSyncing) => set({ isSyncing }),
                setSyncError: (error) => set({ lastSyncError: error }),
                
                updateSettings: (partial) => {
                    set((state) => ({
                        settings: { ...state.settings, ...partial }
                    }));
                },
                
                toggleSetting: (key) => {
                    set((state) => ({
                        settings: {
                            ...state.settings,
                            [key]: !state.settings[key as keyof GameSettings]
                        }
                    }));
                },
                
                toggleDebugSetting: (key) => {
                    set((state) => ({
                        settings: {
                            ...state.settings,
                            debug: {
                                ...state.settings.debug,
                                [key]: !state.settings.debug[key]
                            }
                        }
                    }));
                },
                
                resetSettings: () => set({ settings: DEFAULT_SETTINGS }),
            }),
            {
                name: 'village-idle-storage',
            }
        )
    )
);
