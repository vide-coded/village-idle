import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * RG-002: Auto-Save every 30 seconds
 * Saves game state to LocalStorage via Zustand persistence
 */
export const useAutoSave = () => {
    const setLastSaveTime = useGameStore((state) => state.setLastSaveTime);

    useEffect(() => {
        // Save every 30 seconds
        const interval = setInterval(() => {
            setLastSaveTime(Date.now());
            // Zustand persist middleware handles the actual save to localStorage
        }, 30000); // 30000ms = 30 seconds

        return () => clearInterval(interval);
    }, [setLastSaveTime]);
};
