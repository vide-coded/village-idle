import React from 'react';
import { Hammer, ArrowLeft, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BUILDINGS, BUILDING_RESEARCH_REQUIREMENTS, type BuildingType, type BuildingDefinition } from '../../config/buildings';
import { useBuildingStore } from '../../store/buildingStore';
import { useResourceStore } from '../../store/resourceStore';
import { useResearchStore } from '../../store/researchStore';
import { getBuildingCost } from '../../config/buildings';

export const BuildPage: React.FC = () => {
  const navigate = useNavigate();
  const { placementMode, setPlacementMode } = useBuildingStore();
  const inventory = useResourceStore(state => state.inventory);
  const unlockedTechs = useResearchStore(state => state.unlockedTechs);

  const handleBuildingSelect = (buildingType: string) => {
    setPlacementMode(true, buildingType as BuildingType);
    navigate('/');
  };

  const canAfford = (buildingType: string) => {
    const cost = getBuildingCost(buildingType as BuildingType, 1);
    return cost.every(({ resource, amount }) => {
      const current = inventory[resource as keyof typeof inventory] || 0;
      return current >= amount;
    });
  };
  
  // Check if building is unlocked via research
  const isBuildingUnlocked = (buildingType: string): boolean => {
    const requiredTech = BUILDING_RESEARCH_REQUIREMENTS[buildingType as BuildingType];
    
    // No tech required = always unlocked
    if (!requiredTech) return true;
    
    // Check if required tech is unlocked
    return unlockedTechs.includes(requiredTech);
  };

  return (
    <div className="w-full h-full bg-linear-to-br from-slate-900 to-slate-800 overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="mb-4 flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour au village
          </button>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Hammer className="w-10 h-10 text-amber-400" />
            Construction
          </h1>
          <p className="text-slate-300">
            Sélectionnez un bâtiment à construire, puis cliquez sur une case vide dans votre village
          </p>
        </div>

        {/* Active Placement Mode Banner */}
        {placementMode.active && (
          <div className="mb-6 p-4 bg-amber-900/30 border border-amber-500/50 rounded-lg">
            <div className="flex items-center justify-between">
              <p className="text-amber-300">
                Mode placement actif - Retournez au village pour placer votre bâtiment
              </p>
              <button
                onClick={() => setPlacementMode(false)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        )}

        {/* Building Categories */}
        <div className="space-y-8">
          {/* Production Buildings */}
          <section>
            <h2 className="text-2xl font-bold text-purple-300 mb-4 border-b border-purple-500/30 pb-2">
              Bâtiments de Production
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.entries(BUILDINGS) as [string, BuildingDefinition][])
                .filter(([, def]) => def.category === 'production')
                .map(([type, definition]) => {
                  const cost = getBuildingCost(type as BuildingType, 1);
                  const affordable = canAfford(type);
                  const unlocked = isBuildingUnlocked(type);
                  const buildTime = definition.levels[1].buildTime;
                  const requiredTech = BUILDING_RESEARCH_REQUIREMENTS[type as BuildingType];

                  return (
                    <div
                      key={type}
                      className={`
                        p-5 rounded-lg border-2 transition-all relative
                        ${unlocked && affordable 
                          ? 'bg-slate-800/50 border-slate-600 hover:border-amber-500 hover:shadow-lg hover:shadow-amber-500/20 cursor-pointer' 
                          : 'bg-slate-800/30 border-slate-700/50 opacity-60'
                        }
                      `}
                      onClick={() => unlocked && affordable && handleBuildingSelect(type)}
                    >
                      {/* Locked Overlay */}
                      {!unlocked && (
                        <div className="absolute top-3 right-3">
                          <Lock className="w-5 h-5 text-red-400" />
                        </div>
                      )}
                      
                      {/* Icon & Name */}
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-4xl">{definition.emoji}</span>
                        <h3 className="text-lg font-semibold text-white">{definition.name}</h3>
                      </div>

                      {/* Locked Message */}
                      {!unlocked && requiredTech && (
                        <div className="mb-3 text-xs text-red-400 bg-red-900/20 p-2 rounded">
                          🔒 Nécessite la recherche: {requiredTech}
                        </div>
                      )}

                      {/* Description */}
                      <p className="text-sm text-slate-300 mb-4">{definition.description}</p>

                      {/* Cost */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {cost.map(({ resource, amount }) => {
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

                      {/* Build Time */}
                      {buildTime > 0 && (
                        <div className="text-xs text-slate-400">
                          ⏱️ Temps: {buildTime}s
                        </div>
                      )}

                      {/* Production Info */}
                      {definition.levels[1].productionRate && (
                        <div className="mt-3 text-xs text-purple-300">
                          📊 Production: {definition.levels[1].productionRate}/h
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </section>

          {/* Storage Buildings */}
          <section>
            <h2 className="text-2xl font-bold text-blue-300 mb-4 border-b border-blue-500/30 pb-2">
              Bâtiments de Stockage
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.entries(BUILDINGS) as [string, BuildingDefinition][])
                .filter(([, def]) => def.category === 'storage')
                .map(([type, definition]) => {
                  const cost = getBuildingCost(type as BuildingType, 1);
                  const affordable = canAfford(type);
                  const buildTime = definition.levels[1].buildTime;

                  return (
                    <div
                      key={type}
                      className={`
                        p-5 rounded-lg border-2 transition-all
                        ${affordable 
                          ? 'bg-slate-800/50 border-slate-600 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 cursor-pointer' 
                          : 'bg-slate-800/30 border-slate-700/50 opacity-60'
                        }
                      `}
                      onClick={() => affordable && handleBuildingSelect(type)}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-4xl">{definition.emoji}</span>
                        <h3 className="text-lg font-semibold text-white">{definition.name}</h3>
                      </div>

                      <p className="text-sm text-slate-300 mb-4">{definition.description}</p>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {cost.map(({ resource, amount }) => {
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

                      {buildTime > 0 && (
                        <div className="text-xs text-slate-400">
                          ⏱️ Temps: {buildTime}s
                        </div>
                      )}

                      {definition.levels[1].storageCapacity && (
                        <div className="mt-3 text-xs text-blue-300">
                          📦 Capacité: +{definition.levels[1].storageCapacity}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </section>

          {/* Housing Buildings */}
          <section>
            <h2 className="text-2xl font-bold text-green-300 mb-4 border-b border-green-500/30 pb-2">
              Logements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.entries(BUILDINGS) as [string, BuildingDefinition][])
                .filter(([, def]) => def.category === 'residential')
                .map(([type, definition]) => {
                  const cost = getBuildingCost(type as BuildingType, 1);
                  const affordable = canAfford(type);
                  const unlocked = isBuildingUnlocked(type);
                  const buildTime = definition.levels[1].buildTime;
                  const requiredTech = BUILDING_RESEARCH_REQUIREMENTS[type as BuildingType];

                  return (
                    <div
                      key={type}
                      className={`
                        p-5 rounded-lg border-2 transition-all relative
                        ${unlocked && affordable 
                          ? 'bg-slate-800/50 border-slate-600 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/20 cursor-pointer' 
                          : 'bg-slate-800/30 border-slate-700/50 opacity-60'
                        }
                      `}
                      onClick={() => unlocked && affordable && handleBuildingSelect(type)}
                    >
                      {!unlocked && (
                        <div className="absolute top-3 right-3">
                          <Lock className="w-5 h-5 text-red-400" />
                        </div>
                      )}
                      
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-4xl">{definition.emoji}</span>
                        <h3 className="text-lg font-semibold text-white">{definition.name}</h3>
                      </div>

                      {!unlocked && requiredTech && (
                        <div className="mb-3 text-xs text-red-400 bg-red-900/20 p-2 rounded">
                          🔒 Nécessite la recherche: {requiredTech}
                        </div>
                      )}

                      <p className="text-sm text-slate-300 mb-4">{definition.description}</p>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {cost.map(({ resource, amount }) => {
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

                      {buildTime > 0 && (
                        <div className="text-xs text-slate-400">
                          ⏱️ Temps: {buildTime}s
                        </div>
                      )}

                      {definition.levels[1].residentCapacity && (
                        <div className="mt-3 text-xs text-green-300">
                          👥 Capacité: {definition.levels[1].residentCapacity} villageois
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
