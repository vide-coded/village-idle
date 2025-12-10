import React, { useState } from 'react';
import { useBuildingStore } from '../../store/buildingStore';
import { useResourceStore } from '../../store/resourceStore';
import { useResearchStore } from '../../store/researchStore';
import type { BuildingCategory, BuildingDefinition } from '../../config/buildings';
import { getBuildingsByCategory, BUILDINGS } from '../../config/buildings';
import { 
  isBuildingUnlocked, 
  getRequirementName 
} from '../../utils/buildingRequirements';

const CATEGORIES: { id: BuildingCategory; name: string; icon: string }[] = [
    { id: 'production', name: 'Production', icon: '🌾' },
    { id: 'transformation', name: 'Processing', icon: '⚙️' },
    { id: 'storage', name: 'Storage', icon: '📦' },
    { id: 'residential', name: 'Housing', icon: '🏠' },
    { id: 'social', name: 'Social', icon: '⛲' },
];

export const BuildMenu: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<BuildingCategory>('production');
    const [isOpen, setIsOpen] = useState(false);
    const [showLocked, setShowLocked] = useState(true);
    
    const { setPlacementMode, placementMode } = useBuildingStore();
    const resources = useResourceStore((state) => state.inventory);
    // Subscribe to research store to trigger re-render when research completes
    useResearchStore((state) => state.unlockedTechs);

    const allBuildings = getBuildingsByCategory(selectedCategory);
    
    // Filter buildings based on showLocked toggle
    const buildings = showLocked 
      ? allBuildings 
      : allBuildings.filter(b => isBuildingUnlocked(b.id));

    const canAfford = (building: BuildingDefinition): boolean => {
        const cost = building.levels[1].cost;
        return cost.every(({ resource, amount }) => resources[resource] >= amount);
    };
    
    // Check if building is unlocked
    const isUnlocked = (building: BuildingDefinition): boolean => {
        return isBuildingUnlocked(building.id);
    };

    const handleBuildingSelect = (building: BuildingDefinition) => {
        // Check unlock status before allowing selection
        if (!isUnlocked(building)) {
            return;
        }
        
        if (!canAfford(building)) {
            return;
        }
        setPlacementMode(true, building.id);
    };

    const handleCancelPlacement = () => {
        setPlacementMode(false);
    };

    return (
        <>
            {/* Toggle Button */}
            <button
                className={`build-menu-toggle ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                🏗️ Build
            </button>

            {/* Build Menu Panel */}
            {isOpen && (
                <div className="build-menu">
                    <div className="build-menu-header">
                        <h2>🏗️ Construction Menu</h2>
                        <div className="build-menu-controls">
                            <label className="show-locked-toggle">
                                <input
                                    type="checkbox"
                                    checked={showLocked}
                                    onChange={(e) => setShowLocked(e.target.checked)}
                                />
                                <span>Afficher verrouillés</span>
                            </label>
                            <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
                        </div>
                    </div>

                    {/* Category Tabs */}
                    <div className="category-tabs">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                className={`category-tab ${selectedCategory === cat.id ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                <span className="category-icon">{cat.icon}</span>
                                <span className="category-name">{cat.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Building Grid */}
                    <div className="building-grid">
                        {buildings.map((building) => {
                            const affordable = canAfford(building);
                            const unlocked = isUnlocked(building);
                            const cost = building.levels[1].cost;
                            const requirement = getRequirementName(building.id);

                            return (
                                <div
                                    key={building.id}
                                    className={`building-card ${!unlocked ? 'locked' : ''} ${!affordable ? 'disabled' : ''} ${placementMode.buildingType === building.id ? 'selected' : ''}`}
                                    onClick={() => handleBuildingSelect(building)}
                                >
                                    {/* Lock overlay for locked buildings */}
                                    {!unlocked && (
                                        <div className="lock-overlay">
                                            <div className="lock-icon">🔒</div>
                                            <div className="lock-requirement">
                                                <span className="lock-label">Nécessite:</span>
                                                <span className="lock-tech">{requirement}</span>
                                            </div>
                                        </div>
                                    )}
                                    
                                    <div className="building-emoji">{building.emoji}</div>
                                    <div className="building-info">
                                        <h3>{building.name}</h3>
                                        <p className="building-description">{building.description}</p>

                                        {/* Stats */}
                                        <div className="building-stats">
                                            {building.levels[1].productionRate && (
                                                <div className="stat">
                                                    <span className="stat-icon">⚡</span>
                                                    <span>{building.levels[1].productionRate}/h</span>
                                                </div>
                                            )}
                                            {building.levels[1].storageCapacity && (
                                                <div className="stat">
                                                    <span className="stat-icon">📦</span>
                                                    <span>{building.levels[1].storageCapacity}</span>
                                                </div>
                                            )}
                                            {building.levels[1].residentCapacity && (
                                                <div className="stat">
                                                    <span className="stat-icon">👥</span>
                                                    <span>{building.levels[1].residentCapacity}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Cost */}
                                        <div className="building-cost">
                                            {cost.map(({ resource, amount }) => (
                                                <div
                                                    key={resource}
                                                    className={`cost-item ${resources[resource] >= amount ? 'affordable' : 'expensive'}`}
                                                >
                                                    <span className="resource-name">{resource}</span>
                                                    <span className="resource-amount">{amount}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    
                    {/* Empty state when no unlocked buildings */}
                    {!showLocked && buildings.length === 0 && (
                        <div className="no-buildings-message">
                            <p>🔒 Aucun bâtiment disponible dans cette catégorie.</p>
                            <p>Recherchez de nouvelles technologies pour débloquer plus de bâtiments!</p>
                        </div>
                    )}
                </div>
            )}

            {/* Placement Mode Indicator */}
            {placementMode.active && placementMode.buildingType && (
                <div className="placement-indicator">
                    <div className="placement-info">
                        <span className="placement-emoji">{BUILDINGS[placementMode.buildingType].emoji}</span>
                        <span className="placement-text">
                            Click on the grid to place {BUILDINGS[placementMode.buildingType].name}
                        </span>
                    </div>
                    <button className="cancel-placement" onClick={handleCancelPlacement}>
                        Cancel
                    </button>
                </div>
            )}
        </>
    );
};
