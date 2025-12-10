import { useEffect } from 'react';
import { useToast } from './useToast';
import { getTechnologyById } from '../config/technologies';

/**
 * Hook to listen for research completion events and show notifications
 * Must be used within a component inside ToastProvider
 */
export const useResearchNotifications = () => {
  const { showToast } = useToast();

  useEffect(() => {
    const handleResearchComplete = (event: Event) => {
      const customEvent = event as CustomEvent<{ techId: string; techName: string }>;
      const { techId, techName } = customEvent.detail;
      
      const tech = getTechnologyById(techId);
      if (!tech) return;

      // Build effects description
      const effects: string[] = [];
      tech.effects.forEach(effect => {
        switch (effect.type) {
          case 'production_bonus':
            effects.push(`+${(effect.value * 100).toFixed(0)}% ${effect.resource} production`);
            break;
          case 'unlock_building':
            effects.push(`Unlocked: ${effect.buildingId}`);
            break;
          case 'unlock_feature':
            effects.push(`Unlocked: ${effect.feature}`);
            break;
          case 'reduce_construction_time':
            effects.push(`-${(effect.value * 100).toFixed(0)}% construction time`);
            break;
          case 'villager_capacity':
            effects.push(`+${effect.value} villager capacity`);
            break;
        }
      });

      const message = effects.length > 0 
        ? effects.slice(0, 3).join(', ') + (effects.length > 3 ? '...' : '')
        : 'Research completed successfully';

      showToast(
        `🔬 ${techName} complete! ${message}`,
        'success',
        6000 // 6 seconds
      );
    };

    window.addEventListener('research-complete', handleResearchComplete);

    return () => {
      window.removeEventListener('research-complete', handleResearchComplete);
    };
  }, [showToast]);
};
