import React, { useState } from 'react';
import { Container, Graphics, Text } from '@pixi/react';
import type { ChunkData } from '../types/grid';
import { CHUNK_SIZE, TILE_SIZE } from '../types/grid';
import { Graphics as PixiGraphics } from 'pixi.js';
import { useBuildingStore } from '../store/buildingStore';
import { getBuildingDefinition } from '../config/buildings';

interface GridRendererProps {
    chunks: Record<string, ChunkData>;
}

export const GridRenderer: React.FC<GridRendererProps> = ({ chunks }) => {
    const [hoveredTile, setHoveredTile] = useState<{ x: number; y: number } | null>(null);
    const { buildings, placementMode, buildBuilding, selectBuilding, setPlacementMode, getBuildingAt } = useBuildingStore();

    const drawTile = (g: PixiGraphics, x: number, y: number, type: string, isHovered: boolean, isPlacementValid: boolean) => {
        g.clear();

        // Isometric projection
        const tileWidth = TILE_SIZE;
        const tileHeight = TILE_SIZE / 2;

        const screenX = (x - y) * tileWidth / 2;
        const screenY = (x + y) * tileHeight / 2;

        // Set styles
        g.lineStyle(2, isHovered ? 0xffffff : 0x388e3c, isHovered ? 1 : 0.5);

        // Color based on type and state
        let fillColor = 0x4caf50; // Default green grass
        if (type === 'road') fillColor = 0x795548; // Brown dirt
        else if (type === 'building') fillColor = 0x607d8b; // Blue-grey base
        else if (type === 'obstacle') fillColor = 0xff0000; // Error red

        // Override color if in placement mode and hovered
        if (isHovered && placementMode.active) {
            fillColor = isPlacementValid ? 0x81c784 : 0xe57373; // Green if valid, red if invalid
        }

        g.beginFill(fillColor, isHovered && placementMode.active ? 0.8 : 1);

        // Draw diamond shape
        g.moveTo(screenX, screenY - tileHeight / 2);
        g.lineTo(screenX + tileWidth / 2, screenY);
        g.lineTo(screenX, screenY + tileHeight / 2);
        g.lineTo(screenX - tileWidth / 2, screenY);
        g.closePath();

        g.endFill();

        // Make interactive
        g.interactive = true;
        g.cursor = 'pointer';
    };

    const handleTileClick = (x: number, y: number, chunkId: string) => {
        console.log('Tile clicked:', { x, y, chunkId, placementMode });
        
        if (placementMode.active && placementMode.buildingType) {
            // Try to place building
            console.log('Attempting to place building:', placementMode.buildingType);
            const result = buildBuilding(placementMode.buildingType, x, y, chunkId);
            console.log('Build result:', result);
            if (result.success) {
                setPlacementMode(false); // Exit placement mode after successful build
            } else {
                console.error('Build failed:', result.error);
                alert(result.error);
            }
        } else {
            // Check if there's a building at this position
            const building = getBuildingAt(x, y);
            console.log('Building at position:', building);
            if (building) {
                selectBuilding(building.id);
            }
        }
    };

    const getScreenPosition = (x: number, y: number) => {
        const tileWidth = TILE_SIZE;
        const tileHeight = TILE_SIZE / 2;
        const screenX = (x - y) * tileWidth / 2;
        const screenY = (x + y) * tileHeight / 2;
        return { screenX, screenY };
    };

    return (
        <Container sortableChildren={true}>
            {/* Render Tiles */}
            {Object.values(chunks).map((chunk) => (
                <Container key={chunk.id}>
                    {chunk.tiles.map((row, y) =>
                        row.map((tile, x) => {
                            const globalX = chunk.x * CHUNK_SIZE + x;
                            const globalY = chunk.y * CHUNK_SIZE + y;
                            const isHovered = hoveredTile?.x === globalX && hoveredTile?.y === globalY;
                            const isPlacementValid = tile.type === 'empty' && !getBuildingAt(globalX, globalY);

                            return (
                                <Graphics
                                    key={`${globalX},${globalY}`}
                                    draw={(g: any) => drawTile(g, globalX, globalY, tile.type, isHovered, isPlacementValid)}
                                    zIndex={globalX + globalY}
                                    pointermove={() => setHoveredTile({ x: globalX, y: globalY })}
                                    pointerout={() => setHoveredTile(null)}
                                    pointerdown={() => handleTileClick(globalX, globalY, chunk.id)}
                                />
                            );
                        })
                    )}
                </Container>
            ))}

            {/* Render Buildings */}
            {Object.values(buildings).map((building) => {
                const definition = getBuildingDefinition(building.type);
                const { screenX, screenY } = getScreenPosition(building.position.x, building.position.y);

                return (
                    <Container 
                        key={building.id} 
                        zIndex={building.position.x + building.position.y + 1000}
                        interactive={true}
                        pointerdown={() => {
                            console.log('Building container clicked:', building.id);
                            selectBuilding(building.id);
                        }}
                        cursor="pointer"
                    >
                        {/* Hit area graphics */}
                        <Graphics
                            draw={(g: any) => {
                                g.clear();
                                g.beginFill(0xff0000, 0.1); // Slightly visible red for debugging
                                g.drawRect(screenX - 20, screenY - 40, 40, 40); // Square around building
                                g.endFill();
                            }}
                        />
                        {/* Building Emoji */}
                        <Text
                            text={definition.emoji}
                            x={screenX}
                            y={screenY - 20}
                            anchor={0.5}
                            interactive={false}
                            style={{
                                fontSize: 32,
                                fontFamily: 'Arial',
                            } as any}
                        />
                        {/* Building Level Badge */}
                        {building.level > 1 && (
                            <Text
                                text={`L${building.level}`}
                                x={screenX + 16}
                                y={screenY - 30}
                                anchor={0.5}
                                interactive={false}
                                style={{
                                    fontSize: 12,
                                    fontFamily: 'Arial',
                                    fill: 0xffffff,
                                    fontWeight: 'bold',
                                } as any}
                            />
                        )}
                        {/* Construction indicator */}
                        {building.status === 'building' && (
                            <Text
                                text="🔨"
                                x={screenX - 16}
                                y={screenY - 30}
                                anchor={0.5}
                                interactive={false}
                                style={{
                                    fontSize: 16,
                                    fontFamily: 'Arial',
                                } as any}
                            />
                        )}
                    </Container>
                );
            })}
        </Container>
    );
};
