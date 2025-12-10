import { useEffect } from 'react';
import { useResearchStore } from '../store/researchStore';
import { useToast } from './useToast';

// Hook to periodically check if research is complete
export function useResearchUpdater() {
  const checkActiveResearch = useResearchStore(state => state.checkActiveResearch);
  const { showToast } = useToast();

  useEffect(() => {
    // Check every second
    const interval = setInterval(() => {
      checkActiveResearch();
    }, 1000);

    // Listen for research completion events
    const handleResearchComplete = (event: Event) => {
      const customEvent = event as CustomEvent<{ techId: string; techName: string }>;
      showToast(`Recherche terminée : ${customEvent.detail.techName}`, 'success', 5000);
    };

    window.addEventListener('research-complete', handleResearchComplete);

    return () => {
      clearInterval(interval);
      window.removeEventListener('research-complete', handleResearchComplete);
    };
  }, [checkActiveResearch, showToast]);
}
