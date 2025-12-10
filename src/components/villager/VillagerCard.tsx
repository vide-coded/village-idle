import React from 'react';
import type { Villager } from '../../types/villager';
import { getTrait } from '../../config/villagerTraits';
import { useBuildingStore } from '../../store/buildingStore';
import { useVillagerStore } from '../../store/villagerStore';
import { getBuildingDefinition } from '../../config/buildings';
import { getActivityEmoji, getActivityLabel } from '../../utils/scheduleUtils';

interface VillagerCardProps {
    villager: Villager;
    onClick?: () => void;
    selected?: boolean;
}

export const VillagerCard: React.FC<VillagerCardProps> = ({ villager, onClick, selected }) => {
    const buildings = useBuildingStore((state) => state.buildings);
    const getCurrentActivity = useVillagerStore((state) => state.getCurrentActivity);

    // Get job and home building names
    const jobBuilding = villager.jobId ? buildings[villager.jobId] : null;
    const homeBuilding = villager.homeId ? buildings[villager.homeId] : null;

    const jobName = jobBuilding ? getBuildingDefinition(jobBuilding.type).name : 'Unemployed';
    const homeName = homeBuilding ? getBuildingDefinition(homeBuilding.type).name : 'Homeless';

    // Get current activity
    const currentActivity = getCurrentActivity(villager.id);

    // Get XP progress
    const xpForNextLevel = villager.level * 100;
    const xpProgress = (villager.xp / xpForNextLevel) * 100;

    // Get stat colors
    const getStatColor = (value: number) => {
        if (value >= 70) return 'stat-good';
        if (value >= 40) return 'stat-medium';
        return 'stat-bad';
    };

    return (
        <div
            className={`villager-card ${selected ? 'selected' : ''}`}
            onClick={onClick}
        >
            {/* Avatar */}
            <div className="villager-avatar">
                <div className="avatar-placeholder">
                    👤
                </div>
                <div className="villager-level">Lv.{villager.level}</div>
            </div>

            {/* Info */}
            <div className="villager-info">
                <h3 className="villager-name">{villager.name}</h3>

                {/* Traits */}
                <div className="villager-traits">
                    {villager.traits.map((traitId) => {
                        const trait = getTrait(traitId);
                        return (
                            <span key={traitId} className="trait-badge" title={trait.description}>
                                {trait.emoji}
                            </span>
                        );
                    })}
                </div>

                {/* Current Activity */}
                {currentActivity && (
                    <div className="current-activity">
                        <span className="activity-emoji">{getActivityEmoji(currentActivity)}</span>
                        <span className="activity-label">{getActivityLabel(currentActivity)}</span>
                    </div>
                )}

                {/* Job & Home */}
                <div className="villager-assignments">
                    <div className="assignment">
                        <span className="assignment-icon">💼</span>
                        <span className="assignment-text">{jobName}</span>
                    </div>
                    <div className="assignment">
                        <span className="assignment-icon">🏠</span>
                        <span className="assignment-text">{homeName}</span>
                    </div>
                </div>

                {/* Stats Bars */}
                <div className="villager-stats">
                    <div className="stat-row">
                        <span className="stat-label">😊 Happiness</span>
                        <div className="stat-bar">
                            <div
                                className={`stat-fill ${getStatColor(villager.stats.happiness)}`}
                                style={{ width: `${villager.stats.happiness}%` }}
                            />
                        </div>
                        <span className="stat-value">{Math.round(villager.stats.happiness)}</span>
                    </div>

                    <div className="stat-row">
                        <span className="stat-label">😴 Fatigue</span>
                        <div className="stat-bar">
                            <div
                                className={`stat-fill ${getStatColor(100 - villager.stats.fatigue)}`}
                                style={{ width: `${villager.stats.fatigue}%` }}
                            />
                        </div>
                        <span className="stat-value">{Math.round(villager.stats.fatigue)}</span>
                    </div>

                    <div className="stat-row">
                        <span className="stat-label">❤️ Health</span>
                        <div className="stat-bar">
                            <div
                                className={`stat-fill ${getStatColor(villager.stats.health)}`}
                                style={{ width: `${villager.stats.health}%` }}
                            />
                        </div>
                        <span className="stat-value">{Math.round(villager.stats.health)}</span>
                    </div>
                </div>

                {/* XP Bar */}
                <div className="xp-section">
                    <div className="xp-label">
                        <span>⭐ XP</span>
                        <span className="xp-text">{Math.round(villager.xp)} / {xpForNextLevel}</span>
                    </div>
                    <div className="xp-bar">
                        <div className="xp-fill" style={{ width: `${xpProgress}%` }} />
                    </div>
                </div>
            </div>
        </div>
    );
};
