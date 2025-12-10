import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ResearchState, ActiveResearch } from '../types/research';
import { getTechnologyById } from '../config/technologies';
import { useResourceStore } from './resourceStore';
import type { ResourceType } from '../types/resources';

interface ResearchStore extends ResearchState {
  startResearch: (techId: string) => boolean;
  completeResearch: (techId: string) => void;
  checkActiveResearch: () => void;
  canResearch: (techId: string) => boolean;
  isUnlocked: (techId: string) => boolean;
  getTechBonuses: () => Record<string, number>;
  getUnlockedBuildings: () => string[];
  getUnlockedFeatures: () => string[];
  hasFeature: (featureId: string) => boolean;
}

export const useResearchStore = create<ResearchStore>()(
  persist(
    (set, get) => ({
      unlockedTechs: [],
      activeResearch: null,

      // RG-001: Check if prerequisites are met and resources available
      canResearch: (techId: string) => {
        const tech = getTechnologyById(techId);
        if (!tech) return false;

        const state = get();
        const resourceStore = useResourceStore.getState();

        // Check if already unlocked
        if (state.unlockedTechs.includes(techId)) return false;

        // RG-002: Only one research at a time
        if (state.activeResearch !== null) return false;

        // Check prerequisites
        const prereqsMet = tech.prerequisites.every(prereq =>
          state.unlockedTechs.includes(prereq)
        );
        if (!prereqsMet) return false;

        // Check resource availability
        const hasResources = tech.cost.every(({ resource, amount }) => {
          return resourceStore.hasEnough(resource as ResourceType, amount);
        });

        return hasResources;
      },

      isUnlocked: (techId: string) => {
        return get().unlockedTechs.includes(techId);
      },

      // RG-003: Spend resources and start research
      startResearch: (techId: string) => {
        const state = get();
        const tech = getTechnologyById(techId);
        
        if (!tech || !state.canResearch(techId)) {
          return false;
        }

        const resourceStore = useResourceStore.getState();

        // Spend resources
        tech.cost.forEach(({ resource, amount }) => {
          resourceStore.removeResource(resource as ResourceType, amount);
        });

        // Start research
        const now = Date.now();
        const activeResearch: ActiveResearch = {
          techId,
          startTime: now,
          endTime: now + tech.duration * 1000
        };

        set({ activeResearch });
        return true;
      },

      // Complete research and apply effects
      completeResearch: (techId: string) => {
        const state = get();
        
        if (state.activeResearch?.techId !== techId) return;

        const tech = getTechnologyById(techId);
        
        set(state => ({
          unlockedTechs: [...state.unlockedTechs, techId],
          activeResearch: null
        }));

        // Show notification (will be handled by component that listens to this)
        if (tech && typeof window !== 'undefined') {
          // Dispatch custom event for notification
          window.dispatchEvent(new CustomEvent('research-complete', {
            detail: { techId, techName: tech.name }
          }));
        }
      },

      // Check if active research is complete (called periodically)
      checkActiveResearch: () => {
        const state = get();
        
        if (!state.activeResearch) return;

        const now = Date.now();
        if (now >= state.activeResearch.endTime) {
          get().completeResearch(state.activeResearch.techId);
        }
      },

      // Get aggregated production bonuses from all unlocked techs
      getTechBonuses: () => {
        const state = get();
        const bonuses: Record<string, number> = {};

        state.unlockedTechs.forEach(techId => {
          const tech = getTechnologyById(techId);
          if (!tech) return;

          tech.effects.forEach(effect => {
            if (effect.type === 'production_bonus') {
              const current = bonuses[effect.resource] || 0;
              bonuses[effect.resource] = current + effect.value;
            }
          });
        });

        return bonuses;
      },

      // Get list of unlocked building IDs
      getUnlockedBuildings: () => {
        const state = get();
        const buildings: string[] = [];

        state.unlockedTechs.forEach(techId => {
          const tech = getTechnologyById(techId);
          if (!tech) return;

          tech.effects.forEach(effect => {
            if (effect.type === 'unlock_building') {
              buildings.push(effect.buildingId);
            }
          });
        });

        return buildings;
      },

      // Get list of unlocked features
      getUnlockedFeatures: () => {
        const state = get();
        const features: string[] = [];

        state.unlockedTechs.forEach(techId => {
          const tech = getTechnologyById(techId);
          if (!tech) return;

          tech.effects.forEach(effect => {
            if (effect.type === 'unlock_feature') {
              features.push(effect.feature);
            }
          });
        });

        return features;
      },

      // Check if a specific feature is unlocked
      hasFeature: (featureId: string) => {
        const features = get().getUnlockedFeatures();
        return features.includes(featureId);
      }
    }),
    {
      name: 'research-storage'
    }
  )
);
