import { useEffect } from 'react';
import { useVillagerStore } from '../store/villagerStore';

/**
 * Hook to periodically update villager fatigue based on their current activity
 * Updates every minute to simulate real-time fatigue changes
 * 
 * TODO: RG-003 - Implement happiness-based departure mechanic:
 * - If happiness < 20% for extended period, risk of villager leaving
 * - Add warning notification before departure
 */
export const useVillagerFatigueUpdater = () => {
    const updateFatigueFromActivity = useVillagerStore((state) => state.updateFatigueFromActivity);

    useEffect(() => {
        // Update fatigue every minute (60 seconds)
        const interval = setInterval(() => {
            updateFatigueFromActivity();
        }, 60000); // 60000ms = 1 minute

        // Also update immediately on mount
        updateFatigueFromActivity();

        return () => clearInterval(interval);
    }, [updateFatigueFromActivity]);
};
