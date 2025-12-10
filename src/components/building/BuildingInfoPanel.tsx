import React, { useState, useEffect } from 'react';
import { useBuildingStore } from '../../store/buildingStore';
import { useResourceStore } from '../../store/resourceStore';
import { useVillagerStore } from '../../store/villagerStore';
import { getBuildingDefinition, getBuildingCost } from '../../config/buildings';
import { getProducedResource } from '../../utils/productionUtils';
import { getBonusDescription, getTotalBonusMultiplier } from '../../utils/researchEffects';

export const BuildingInfoPanel: React.FC = () => {
    const { selectedBuildingId, buildings, upgradeBuilding, destroyBuilding, selectBuilding, assignVillagerToBuilding, unassignVillagerFromBuilding } = useBuildingStore();
    const resources = useResourceStore((state) => state.inventory);
    const { villagers } = useVillagerStore();
    const [showVillagerSelect, setShowVillagerSelect] = useState(false);
    const [now, setNow] = useState(() => Date.now());

    // Debug logging
    useEffect(() => {
        console.log('[BuildingInfoPanel] Render - selectedBuildingId:', selectedBuildingId);
        console.log('[BuildingInfoPanel] Buildings count:', Object.keys(buildings).length);
    });

    // Update timer every second for construction countdown
    useEffect(() => {
        const interval = setInterval(() => {
            setNow(Date.now());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    console.log('[BuildingInfoPanel] Check - selectedBuildingId:', selectedBuildingId);
    if (!selectedBuildingId) {
        console.log('[BuildingInfoPanel] Returning null - no building selected');
        return null;
    }

    const building = buildings[selectedBuildingId];
    console.log('[BuildingInfoPanel] Building found:', building);
    if (!building) {
        console.log('[BuildingInfoPanel] Returning null - building not found in store');
        return null;
    }

    const definition = getBuildingDefinition(building.type);
    const currentStats = definition.levels[building.level];
    const nextLevel = building.level + 1;
    const nextStats = definition.levels[nextLevel];
    const upgradeCost = nextStats ? getBuildingCost(building.type, nextLevel) : null;

    const canAffordUpgrade = upgradeCost
        ? upgradeCost.every(({ resource, amount }) => resources[resource] >= amount)
        : false;

    // Get research bonus information
    const resourceType = getProducedResource(building);
    const bonusDescription = resourceType ? getBonusDescription(resourceType) : null;
    const bonusMultiplier = resourceType ? getTotalBonusMultiplier(resourceType) : 1;

    const handleUpgrade = () => {
        const result = upgradeBuilding(selectedBuildingId);
        if (!result.success) {
            alert(result.error);
        }
    };

    const handleDestroy = () => {
        if (confirm(`Are you sure you want to destroy this ${definition.name}? You will receive 50% of resources back.`)) {
            destroyBuilding(selectedBuildingId);
        }
    };

    const handleClose = () => {
        selectBuilding(null);
    };

    const handleAssignVillager = (villagerId: string) => {
        const result = assignVillagerToBuilding(selectedBuildingId, villagerId);
        if (!result.success) {
            alert(result.error);
        } else {
            setShowVillagerSelect(false);
        }
    };

    const handleUnassignVillager = () => {
        const result = unassignVillagerFromBuilding(selectedBuildingId);
        if (!result.success) {
            alert(result.error);
        }
    };

    // Calculate time remaining if building is under construction
    const timeRemaining = building.buildCompletesAt
        ? Math.max(0, building.buildCompletesAt - now)
        : 0;
    const secondsRemaining = Math.ceil(timeRemaining / 1000);

    // Get assigned villager details
    const assignedVillager = building.assignedVillagerId ? villagers[building.assignedVillagerId] : null;

    // Get available villagers (not assigned to any job)
    const availableVillagers = Object.values(villagers).filter(v => !v.jobId);

    // Check if building can have workers (production buildings)
    const canHaveWorker = definition.category === 'production' || definition.category === 'transformation';

    return (
        <div className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:w-96 bg-gray-800 border-2 border-gray-600 rounded-lg shadow-2xl z-50 pointer-events-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-600 bg-gray-700">
                <div className="flex items-center gap-3">
                    <span className="text-4xl">{definition.emoji}</span>
                    <div>
                        <h2 className="text-xl font-bold text-white">{definition.name}</h2>
                        <p className="text-sm text-gray-400">Level {building.level}</p>
                    </div>
                </div>
                <button 
                    className="text-gray-400 hover:text-white text-2xl font-bold px-2"
                    onClick={handleClose}
                >
                    ✕
                </button>
            </div>

            <div className="p-4 max-h-96 overflow-y-auto">
                {/* Status */}
                <div className="mb-4">
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        building.status === 'building' ? 'bg-yellow-600 text-white' :
                        building.status === 'active' ? 'bg-green-600 text-white' :
                        'bg-gray-600 text-white'
                    }`}>
                        {building.status === 'building' && `🔨 Building... ${secondsRemaining}s`}
                        {building.status === 'active' && '✅ Active'}
                        {building.status === 'paused' && '⏸️ Paused'}
                    </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 mb-4">{definition.description}</p>

                {/* Worker Assignment Section */}
                {canHaveWorker && building.status === 'active' && (
                    <div className="mb-4 p-3 bg-gray-700 rounded-lg">
                        <h3 className="text-lg font-semibold text-white mb-2">👷 Worker Assignment</h3>
                        {assignedVillager ? (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl">{assignedVillager.avatarId}</span>
                                    <div>
                                        <span className="block text-white font-medium">{assignedVillager.name}</span>
                                        <span className="text-sm text-gray-400">Level {assignedVillager.level}</span>
                                    </div>
                                </div>
                                <button 
                                    className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition"
                                    onClick={handleUnassignVillager}
                                >
                                    ✕ Unassign
                                </button>
                            </div>
                        ) : (
                            <div>
                                {showVillagerSelect ? (
                                    <div>
                                        <p className="text-sm text-gray-300 mb-2">Select a villager to assign:</p>
                                        {availableVillagers.length > 0 ? (
                                            <div className="space-y-2 mb-2">
                                                {availableVillagers.map(villager => (
                                                    <button
                                                        key={villager.id}
                                                        className="w-full flex items-center gap-2 p-2 bg-gray-600 hover:bg-gray-500 rounded transition"
                                                        onClick={() => handleAssignVillager(villager.id)}
                                                    >
                                                        <span className="text-xl">{villager.avatarId}</span>
                                                        <div className="flex-1 text-left">
                                                            <span className="block text-white text-sm">{villager.name}</span>
                                                            <span className="text-xs text-gray-300">Lv {villager.level}</span>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-gray-400 mb-2">No available villagers. All villagers are assigned to jobs.</p>
                                        )}
                                        <button 
                                            className="w-full px-3 py-1 bg-gray-600 hover:bg-gray-500 text-white text-sm rounded transition"
                                            onClick={() => setShowVillagerSelect(false)}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <p className="text-sm text-gray-400 mb-2">⚠️ No worker assigned. This building needs a worker to produce resources.</p>
                                        <button 
                                            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
                                            onClick={() => setShowVillagerSelect(true)}
                                        >
                                            ➕ Assign Villager
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Current Stats */}
                <div className="mb-4">
                    <h3 className="text-lg font-semibold text-white mb-2">Current Stats</h3>
                    <div className="grid grid-cols-2 gap-2">{currentStats.productionRate && (
                            <>
                                <div className="p-2 bg-gray-700 rounded">
                                    <span className="block text-xs text-gray-400">⚡ Base Production</span>
                                    <span className="stat-value">{currentStats.productionRate}/hour</span>
                                </div>
                                {bonusDescription && bonusMultiplier > 1 && (
                                    <div className="stat-item research-bonus">
                                        <span className="stat-label">🔬 Research Bonus</span>
                                        <span className="stat-value bonus-text">{bonusDescription}</span>
                                    </div>
                                )}
                                {bonusMultiplier > 1 && (
                                    <div className="stat-item actual-production">
                                        <span className="stat-label">✨ Actual Production</span>
                                        <span className="stat-value highlight-text">
                                            {(currentStats.productionRate * bonusMultiplier).toFixed(1)}/hour
                                        </span>
                                    </div>
                                )}
                            </>
                        )}
                        {currentStats.storageCapacity && (
                            <div className="stat-item">
                                <span className="stat-label">📦 Storage</span>
                                <span className="stat-value">{currentStats.storageCapacity}</span>
                            </div>
                        )}
                        {currentStats.residentCapacity && (
                            <div className="stat-item">
                                <span className="stat-label">👥 Capacity</span>
                                <span className="stat-value">{currentStats.residentCapacity} villagers</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Upgrade Section */}
                {nextStats && (
                    <div className="upgrade-section">
                        <h3>Upgrade to Level {nextLevel}</h3>

                        {/* Next Level Stats */}
                        <div className="stats-grid upgrade-stats">
                            {nextStats.productionRate && (
                                <div className="stat-item">
                                    <span className="stat-label">⚡ Production</span>
                                    <span className="stat-value">
                                        {currentStats.productionRate} → <strong>{nextStats.productionRate}</strong>
                                    </span>
                                </div>
                            )}
                            {nextStats.storageCapacity && (
                                <div className="stat-item">
                                    <span className="stat-label">📦 Storage</span>
                                    <span className="stat-value">
                                        {currentStats.storageCapacity} → <strong>{nextStats.storageCapacity}</strong>
                                    </span>
                                </div>
                            )}
                            {nextStats.residentCapacity && (
                                <div className="stat-item">
                                    <span className="stat-label">👥 Capacity</span>
                                    <span className="stat-value">
                                        {currentStats.residentCapacity} → <strong>{nextStats.residentCapacity}</strong>
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Upgrade Cost */}
                        {upgradeCost && (
                            <div className="upgrade-cost">
                                <p className="cost-label">Cost:</p>
                                <div className="cost-items">
                                    {upgradeCost.map(({ resource, amount }) => (
                                        <div
                                            key={resource}
                                            className={`cost-item ${resources[resource] >= amount ? 'affordable' : 'expensive'}`}
                                        >
                                            <span className="resource-name">{resource}</span>
                                            <span className="resource-amount">
                                                {resources[resource]} / {amount}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button
                            className="upgrade-btn"
                            onClick={handleUpgrade}
                            disabled={!canAffordUpgrade || building.status === 'building'}
                        >
                            {canAffordUpgrade ? '⬆️ Upgrade' : '❌ Not Enough Resources'}
                        </button>
                    </div>
                )}

                {!nextStats && (
                    <div className="max-level-notice">
                        <span>⭐</span>
                        <p>This building is at maximum level!</p>
                    </div>
                )}

                {/* Actions */}
                <div className="actions-section">
                    <button className="destroy-btn" onClick={handleDestroy}>
                        🗑️ Destroy (50% refund)
                    </button>
                </div>
            </div>
        </div>
    );
};
