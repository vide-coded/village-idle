import { useEffect } from 'react';
import { useBuildingStore } from '../store/buildingStore';

/**
 * Hook to periodically update building construction status
 */
export const useBuildingUpdater = () => {
    const updateBuildingStatus = useBuildingStore((state) => state.updateBuildingStatus);

    useEffect(() => {
        // Update building status every second
        const interval = setInterval(() => {
            updateBuildingStatus();
        }, 1000);

        return () => clearInterval(interval);
    }, [updateBuildingStatus]);
};
