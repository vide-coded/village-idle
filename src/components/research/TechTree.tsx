import React, { useState, useEffect } from 'react';
import { TECHNOLOGIES } from '../../config/technologies';
import { useResearchStore } from '../../store/researchStore';
import { useResourceStore } from '../../store/resourceStore';
import { Clock, CheckCircle, Lock, Beaker, Sparkles, Zap } from 'lucide-react';
import type { TechNode } from '../../types/research';

export const TechTree: React.FC = () => {
  const { unlockedTechs, activeResearch, canResearch, startResearch } = useResearchStore();
  const inventory = useResourceStore(state => state.inventory);
  const [researchProgress, setResearchProgress] = useState(0);
  const [completedRecently, setCompletedRecently] = useState<string | null>(null);

  // Update research progress
  useEffect(() => {
    if (!activeResearch) return;

    const updateProgress = () => {
      const now = Date.now();
      const duration = activeResearch.endTime - activeResearch.startTime;
      const elapsed = now - activeResearch.startTime;
      const progress = Math.min((elapsed / duration) * 100, 100);
      setResearchProgress(progress);
    };

    updateProgress();
    const interval = setInterval(updateProgress, 100); // Update more frequently for smoother animation
    return () => clearInterval(interval);
  }, [activeResearch]);

  // Listen for research completion to show celebration
  useEffect(() => {
    const handleResearchComplete = (event: Event) => {
      const customEvent = event as CustomEvent<{ techId: string }>;
      setCompletedRecently(customEvent.detail.techId);
      setTimeout(() => setCompletedRecently(null), 3000); // Clear after 3 seconds
    };

    window.addEventListener('research-complete', handleResearchComplete);
    return () => window.removeEventListener('research-complete', handleResearchComplete);
  }, []);

  const getTechStatus = (tech: TechNode): 'unlocked' | 'researching' | 'available' | 'locked' => {
    if (unlockedTechs.includes(tech.id)) return 'unlocked';
    if (activeResearch?.techId === tech.id) return 'researching';
    if (canResearch(tech.id)) return 'available';
    return 'locked';
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const handleStartResearch = (techId: string) => {
    const success = startResearch(techId);
    if (!success) {
      console.error('Cannot start research');
    }
  };

  // Group technologies by tier
  const techsByTier = TECHNOLOGIES.reduce((acc, tech) => {
    if (!acc[tech.tier]) acc[tech.tier] = [];
    acc[tech.tier].push(tech);
    return acc;
  }, {} as Record<number, TechNode[]>);

  return (
    <div className="w-full h-full overflow-y-auto p-6 bg-linear-to-br from-slate-900 to-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Beaker className="w-10 h-10 text-purple-400" />
            Arbre Technologique
          </h1>
          <p className="text-slate-300">Débloquez de nouvelles technologies pour améliorer votre village</p>
        </div>

        {/* Active Research Display */}
        {activeResearch && (
          <div className="mb-8 p-6 bg-purple-900/30 border border-purple-500/50 rounded-lg shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <div className="relative">
                  <Clock className="w-5 h-5 text-purple-400" />
                  <span className="absolute inset-0 animate-ping">
                    <Clock className="w-5 h-5 text-purple-400 opacity-75" />
                  </span>
                </div>
                Recherche en cours
              </h3>
              <div className="flex items-center gap-3">
                <span className="text-purple-300 font-mono text-lg font-bold">
                  {researchProgress.toFixed(1)}%
                </span>
                <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
              </div>
            </div>
            
            {/* Progress bar with gradient and glow */}
            <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden shadow-inner mb-3">
              <div
                className="h-full bg-linear-to-r from-purple-500 via-pink-500 to-purple-500 transition-all duration-300 relative"
                style={{ width: `${researchProgress}%` }}
              >
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
              </div>
            </div>
            
            {/* Tech name and estimated time */}
            <div className="flex items-center justify-between text-sm">
              <p className="text-slate-300 font-medium">
                {TECHNOLOGIES.find(t => t.id === activeResearch.techId)?.name}
              </p>
              <p className="text-slate-400">
                {(() => {
                  const remaining = activeResearch.endTime - Date.now();
                  const seconds = Math.max(0, Math.floor(remaining / 1000));
                  if (seconds < 60) return `${seconds}s restant`;
                  const minutes = Math.floor(seconds / 60);
                  return `${minutes}m ${seconds % 60}s restant`;
                })()}
              </p>
            </div>
          </div>
        )}

        {/* Tech Tree by Tiers */}
        <div className="space-y-12">
          {Object.entries(techsByTier)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([tier, techs]) => (
              <div key={tier} className="space-y-4">
                <h2 className="text-2xl font-bold text-purple-300 border-b border-purple-500/30 pb-2">
                  Niveau {tier}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {techs.map(tech => {
                    const status = getTechStatus(tech);
                    const isResearching = status === 'researching';
                    const isRecentlyCompleted = completedRecently === tech.id;
                    
                    return (
                      <div
                        key={tech.id}
                        className={`
                          p-5 rounded-lg border-2 transition-all duration-300 relative
                          ${status === 'unlocked' ? 'bg-green-900/20 border-green-500/50' : ''}
                          ${status === 'researching' ? 'bg-purple-900/20 border-purple-500 shadow-lg shadow-purple-500/20 animate-pulse' : ''}
                          ${status === 'available' ? 'bg-blue-900/20 border-blue-500/50 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-[1.02] cursor-pointer' : ''}
                          ${status === 'locked' ? 'bg-slate-800/50 border-slate-600/30 opacity-60' : ''}
                          ${isRecentlyCompleted ? 'animate-[pulse_0.5s_ease-in-out_3]' : ''}
                        `}
                      >
                        {/* Celebration sparkles for recently completed */}
                        {isRecentlyCompleted && (
                          <>
                            <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-spin" />
                            <Sparkles className="absolute -bottom-2 -left-2 w-6 h-6 text-yellow-400 animate-bounce" />
                          </>
                        )}

                        {/* Header */}
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-semibold text-white flex-1">{tech.name}</h3>
                          <div className="ml-2">
                            {status === 'unlocked' && (
                              <CheckCircle className={`w-6 h-6 text-green-400 ${isRecentlyCompleted ? 'animate-bounce' : ''}`} />
                            )}
                            {status === 'researching' && (
                              <div className="relative">
                                <Clock className="w-6 h-6 text-purple-400 animate-pulse" />
                                <Zap className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400 animate-ping" />
                              </div>
                            )}
                            {status === 'locked' && <Lock className="w-6 h-6 text-slate-500" />}
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-slate-300 mb-4">{tech.description}</p>

                        {/* Cost */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {tech.cost.map(({ resource, amount }) => {
                            const current = inventory[resource as keyof typeof inventory] || 0;
                            const hasEnough = current >= amount;
                            return (
                              <span
                                key={resource}
                                className={`
                                  text-xs px-2 py-1 rounded
                                  ${hasEnough ? 'bg-green-900/30 text-green-300' : 'bg-red-900/30 text-red-300'}
                                `}
                              >
                                {resource}: {current}/{amount}
                              </span>
                            );
                          })}
                        </div>

                        {/* Duration */}
                        <div className="text-xs text-slate-400 mb-4">
                          ⏱️ Durée: {formatTime(tech.duration)}
                        </div>

                        {/* Prerequisites */}
                        {tech.prerequisites.length > 0 && (
                          <div className="text-xs text-slate-400 mb-4">
                            Requis: {tech.prerequisites.map(p => 
                              TECHNOLOGIES.find(t => t.id === p)?.name
                            ).join(', ')}
                          </div>
                        )}

                        {/* Effects */}
                        <div className="space-y-1 mb-4">
                          {tech.effects.map((effect, idx) => (
                            <div key={idx} className="text-xs text-purple-300">
                              {effect.type === 'production_bonus' && `+${(effect.value * 100).toFixed(0)}% ${effect.resource}`}
                              {effect.type === 'unlock_building' && `🏗️ Débloque: ${effect.buildingId}`}
                              {effect.type === 'unlock_feature' && `✨ Débloque: ${effect.feature}`}
                              {effect.type === 'villager_capacity' && `👥 +${effect.value} villageois`}
                              {effect.type === 'reduce_construction_time' && `⚡ -${(effect.value * 100).toFixed(0)}% temps construction`}
                            </div>
                          ))}
                        </div>

                        {/* Action Button */}
                        {status === 'available' && (
                          <button
                            onClick={() => handleStartResearch(tech.id)}
                            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
                          >
                            Rechercher
                          </button>
                        )}
                        {isResearching && (
                          <div className="text-center text-purple-300 font-semibold">
                            En cours...
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
