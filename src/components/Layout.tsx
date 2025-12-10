import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { GameCanvas } from './GameCanvas';
import { ResourceBar } from './hud/ResourceBar';
import { NavBar } from './hud/NavBar';
import { BuildMenu } from './building/BuildMenu';
import { BuildingInfoPanel } from './building/BuildingInfoPanel';
import { SettingsPanel } from './ui/SettingsPanel';
import { useBuildingUpdater } from '../hooks/useBuildingUpdater';
import { useVillagerAutoRecruit } from '../hooks/useVillagerAutoRecruit';
import { useVillagerFatigueUpdater } from '../hooks/useVillagerFatigueUpdater';
import { useProductionLoop } from '../hooks/useProductionLoop';
import { useAutoSave } from '../hooks/useAutoSave';
import { useResearchUpdater } from '../hooks/useResearchUpdater';


export const Layout: React.FC = () => {
    const location = useLocation();
    const isGameView = location.pathname === '/';
    
    // RG-002: Auto-save every 30 seconds
    useAutoSave();
    // Update building construction status periodically
    useBuildingUpdater();
    // Check for auto-recruitment periodically
    useVillagerAutoRecruit();
    // Update villager fatigue based on current activity
    useVillagerFatigueUpdater();
    // Process production for all buildings
    useProductionLoop();
    // Check research completion
    useResearchUpdater();
    return (
        <div className="relative w-screen h-screen bg-gray-900 overflow-hidden">
            {/* Game Canvas Layer (Background) - only on game view */}
            {isGameView && (
                <div id="game-canvas-container" className="absolute inset-0 z-0">
                    <GameCanvas />
                </div>
            )}

            {/* Resource Bar - Top layer */}
            <div className="absolute top-0 left-0 right-0 z-40 pointer-events-none md:pl-20">
                <div className="pointer-events-auto">
                    <ResourceBar />
                </div>
            </div>

            {/* Navigation - Fixed position */}
            <div className="z-50">
                <NavBar />
            </div>

            {/* Main Content Area - only capture pointer events on non-game views */}
            <div className={`absolute inset-0 z-10 md:pl-20 pb-16 md:pb-0 pt-16 ${isGameView ? 'pointer-events-none' : ''}`}>
                {/* Outlet for routed content */}
                <div className={`w-full h-full overflow-y-auto ${isGameView ? 'pointer-events-none' : 'pointer-events-auto'}`}>
                    <Outlet />
                </div>
            </div>

            {/* Building UI (Only visible on game view) */}
            {isGameView && (
                <div className="z-30 pointer-events-none">
                    <div className="pointer-events-auto">
                        <BuildMenu />
                        <BuildingInfoPanel />
                    </div>
                </div>
            )}

            {/* Settings Panel (Global) */}
            <SettingsPanel />
        </div>
    );
};
