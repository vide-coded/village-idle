import { useEffect } from 'react';
import { useBuildingStore } from '../store/buildingStore';

/**
 * Hook to periodically process production for all buildings
 * Runs every 10 seconds to calculate and award resources
 */
export const useProductionLoop = () => {
    const processProduction = useBuildingStore((state) => state.processProduction);

    useEffect(() => {
        // Process production every 10 seconds
        const interval = setInterval(() => {
            console.log('🏭 Production loop running...');
            processProduction();
        }, 10000); // 10000ms = 10 seconds

        // Also process immediately on mount
        console.log('🏭 Initial production processing...');
        processProduction();

        return () => clearInterval(interval);
    }, [processProduction]);
};
