import { useEffect } from 'react';
import { useVillagerStore } from '../store/villagerStore';

/**
 * Hook to periodically check for auto-recruitment
 */
export const useVillagerAutoRecruit = () => {
    const checkAutoRecruitment = useVillagerStore((state) => state.checkAutoRecruitment);

    useEffect(() => {
        // Check for auto-recruitment every 10 seconds
        const interval = setInterval(() => {
            checkAutoRecruitment();
        }, 10000);

        return () => clearInterval(interval);
    }, [checkAutoRecruitment]);
};
