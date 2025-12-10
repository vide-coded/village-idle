import React from 'react';
import { useResourceStore, getResourceLimits } from '../../store/resourceStore';
import { RESOURCES } from '../../types/resources';
import type { ResourceType } from '../../types/resources';
import { Droplets, Hammer, Pickaxe, Wheat } from 'lucide-react';

const RESOURCE_ICONS: Partial<Record<ResourceType, React.ReactNode>> = {
    wood: <Hammer size={16} />,
    stone: <Pickaxe size={16} />,
    wheat: <Wheat size={16} />,
    water: <Droplets size={16} />,
};

export const ResourceBar: React.FC = () => {
    const inventory = useResourceStore((state) => state.inventory);
    const hasStorageFeature = useResourceStore((state) => state.hasStorageFeature());
    const storageCapacity = useResourceStore((state) => state.storageCapacity);
    const getStorageRemaining = useResourceStore((state) => state.getStorageRemaining);
    const buildingLimits = getResourceLimits();

    // Only show Tier 1 resources for now
    const displayResources: ResourceType[] = ['wood', 'stone', 'wheat', 'water'];

    return (
        <div className="absolute top-0 left-0 w-full h-16 bg-gray-900/90 border-b border-gray-700 flex items-center px-4 gap-6 text-white z-50 pointer-events-auto">
            <div className="font-heading font-bold text-xl text-yellow-500 mr-4">
                Village Idle
            </div>

            {displayResources.map((type) => {
                const def = RESOURCES[type];
                const current = Math.floor(inventory[type]);
                
                // Use storage capacity if feature unlocked, otherwise building limits
                const max = hasStorageFeature ? storageCapacity[type] : buildingLimits[type];
                const remaining = hasStorageFeature ? getStorageRemaining(type) : max - current;
                const percent = Math.min(100, (current / max) * 100);
                const isFull = remaining <= 0;

                return (
                    <div key={type} className="flex flex-col w-32 group relative">
                        <div className="flex items-center justify-between text-sm mb-1">
                            <div className="flex items-center gap-2 text-gray-300">
                                {RESOURCE_ICONS[type]}
                                <span>{def.name}</span>
                            </div>
                            <span className={isFull ? 'text-red-400 font-semibold' : 'text-white'}>
                                {current}/{max === Infinity ? '∞' : max}
                            </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className={`h-full transition-all duration-300 ${
                                    isFull ? 'bg-red-500' : 
                                    hasStorageFeature ? 'bg-purple-500' : 'bg-blue-500'
                                }`}
                                style={{ width: `${percent}%` }}
                            />
                        </div>

                        {/* Tooltip */}
                        <div className="absolute top-full mt-2 hidden group-hover:block bg-black/80 p-2 rounded text-xs whitespace-nowrap z-50">
                            <div>{def.name}: {current} / {max === Infinity ? '∞' : max}</div>
                            {hasStorageFeature && (
                                <div className="text-purple-300 mt-1">
                                    🗄️ Stockage: {remaining === Infinity ? '∞' : remaining} restant
                                </div>
                            )}
                            {isFull && (
                                <div className="text-red-400 mt-1">
                                    ⚠️ Stockage plein!
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
