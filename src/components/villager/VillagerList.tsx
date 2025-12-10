import React, { useState } from 'react';
import { useVillagerStore } from '../../store/villagerStore';
import { VillagerCard } from './VillagerCard';

export const VillagerList: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const {
        villagers,
        selectedVillagerId,
        selectVillager,
        recruitVillager,
        getPopulationCapacity,
        autoRecruitEnabled,
        setAutoRecruit,
    } = useVillagerStore();

    const { current, max } = getPopulationCapacity();
    const villagerList = Object.values(villagers);

    const handleRecruit = () => {
        const result = recruitVillager();
        if (!result.success) {
            alert(result.error);
        }
    };

    return (
        <>
            {/* Toggle Button */}
            <button
                className={`villager-list-toggle ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                👥 Villagers ({current}/{max})
            </button>

            {/* Villager List Panel */}
            {isOpen && (
                <div className="villager-list-panel">
                    <div className="villager-list-header">
                        <div className="header-content">
                            <h2>👥 Villagers</h2>
                            <div className="population-badge">
                                {current} / {max}
                            </div>
                        </div>
                        <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
                    </div>

                    {/* Controls */}
                    <div className="villager-controls">
                        <button
                            className="recruit-btn"
                            onClick={handleRecruit}
                            disabled={current >= max}
                        >
                            ➕ Recruit Villager
                        </button>

                        <label className="auto-recruit-toggle">
                            <input
                                type="checkbox"
                                checked={autoRecruitEnabled}
                                onChange={(e) => setAutoRecruit(e.target.checked)}
                            />
                            <span>Auto-recruit</span>
                        </label>
                    </div>

                    {/* Villager Grid */}
                    <div className="villager-grid">
                        {villagerList.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">🏘️</div>
                                <p className="empty-text">No villagers yet!</p>
                                <p className="empty-hint">
                                    {max === 0
                                        ? 'Build houses to attract villagers'
                                        : 'Click "Recruit Villager" to get started'}
                                </p>
                            </div>
                        ) : (
                            villagerList.map((villager) => (
                                <VillagerCard
                                    key={villager.id}
                                    villager={villager}
                                    selected={selectedVillagerId === villager.id}
                                    onClick={() => selectVillager(villager.id)}
                                />
                            ))
                        )}
                    </div>

                    {/* Info Footer */}
                    {max === 0 && (
                        <div className="info-footer">
                            💡 <strong>Tip:</strong> Build residential buildings (houses) to increase population capacity!
                        </div>
                    )}
                </div>
            )}
        </>
    );
};
