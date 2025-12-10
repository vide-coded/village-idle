import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { ChunkData, TileData } from '../types/grid';
import { CHUNK_SIZE } from '../types/grid';
import { useResourceStore } from './resourceStore';

interface GridState {
    chunks: Record<string, ChunkData>; // Key: "x,y"
    unlockedChunks: string[]; // List of unlocked chunk IDs
    
    // Actions
    unlockChunk: (chunkId: string) => { success: boolean; error?: string };
    isChunkUnlocked: (chunkId: string) => boolean;
    getChunk: (chunkId: string) => ChunkData | undefined;
    getTileAt: (globalX: number, globalY: number) => TileData | null;
    updateTile: (globalX: number, globalY: number, updates: Partial<TileData>) => void;
    initializeChunk: (chunkId: string, cx: number, cy: number) => void;
}

/**
 * Create empty tiles for a chunk
 */
function createEmptyTiles(): TileData[][] {
    const tiles: TileData[][] = [];
    for (let y = 0; y < CHUNK_SIZE; y++) {
        const row: TileData[] = [];
        for (let x = 0; x < CHUNK_SIZE; x++) {
            row.push({
                x,
                y,
                type: 'empty',
                variant: Math.floor(Math.random() * 3), // 0-2 for visual variety
            });
        }
        tiles.push(row);
    }
    return tiles;
}

/**
 * Convert global coordinates to chunk coordinates
 */
export function globalToChunk(globalX: number, globalY: number): { cx: number; cy: number; lx: number; ly: number } {
    const cx = Math.floor(globalX / CHUNK_SIZE);
    const cy = Math.floor(globalY / CHUNK_SIZE);
    const lx = ((globalX % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    const ly = ((globalY % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    return { cx, cy, lx, ly };
}

/**
 * Calculate chunk unlock cost
 * RG-002: Cost = Base * 1.5^(N-1) where N is number of unlocked chunks
 */
export function calculateChunkCost(numUnlockedChunks: number): { wood: number; stone: number } {
    const BASE_WOOD = 50;
    const BASE_STONE = 30;
    const exponent = numUnlockedChunks - 1;
    const multiplier = Math.pow(1.5, Math.max(0, exponent));
    
    return {
        wood: Math.floor(BASE_WOOD * multiplier),
        stone: Math.floor(BASE_STONE * multiplier),
    };
}

/**
 * Check if a chunk is adjacent to any unlocked chunk
 * RG-003: Only orthogonal adjacency (not diagonal)
 */
export function isChunkAdjacent(chunkId: string, unlockedChunks: string[]): boolean {
    const [x, y] = chunkId.split(',').map(Number);
    
    const adjacentIds = [
        `${x},${y - 1}`, // Top
        `${x},${y + 1}`, // Bottom
        `${x - 1},${y}`, // Left
        `${x + 1},${y}`, // Right
    ];
    
    return adjacentIds.some(id => unlockedChunks.includes(id));
}

export const useGridStore = create<GridState>()(
    devtools(
        persist(
            (set, get) => ({
                chunks: {
                    '0,0': {
                        id: '0,0',
                        x: 0,
                        y: 0,
                        tiles: createEmptyTiles(),
                    },
                },
                unlockedChunks: ['0,0'], // Start with initial chunk
                
                // ========== UNLOCK CHUNK ==========
                unlockChunk: (chunkId: string) => {
                    const state = get();
                    
                    // Check if already unlocked
                    if (state.unlockedChunks.includes(chunkId)) {
                        return { success: false, error: 'Chunk already unlocked' };
                    }
                    
                    // RG-003: Check adjacency (skip for initial chunk)
                    if (state.unlockedChunks.length > 0 && !isChunkAdjacent(chunkId, state.unlockedChunks)) {
                        return { success: false, error: 'Chunk is not adjacent to any unlocked area' };
                    }
                    
                    // Calculate cost
                    const cost = calculateChunkCost(state.unlockedChunks.length + 1);
                    
                    // Check resources (will be integrated with resourceStore)
                    const resourceStore = useResourceStore.getState();
                    
                    if (!resourceStore.hasEnough('wood', cost.wood) || !resourceStore.hasEnough('stone', cost.stone)) {
                        return { 
                            success: false, 
                            error: `Not enough resources. Need ${cost.wood} wood and ${cost.stone} stone` 
                        };
                    }
                    
                    // Deduct resources
                    resourceStore.removeResource('wood', cost.wood);
                    resourceStore.removeResource('stone', cost.stone);
                    
                    // FIXED: Single atomic update for both chunk initialization and unlocking
                    const [cx, cy] = chunkId.split(',').map(Number);
                    
                    set((state) => {
                        // Prepare new chunk if doesn't exist
                        const newChunk: ChunkData = state.chunks[chunkId] || {
                            id: chunkId,
                            x: cx,
                            y: cy,
                            tiles: createEmptyTiles(),
                        };
                        
                        return {
                            chunks: {
                                ...state.chunks,
                                [chunkId]: newChunk,
                            },
                            unlockedChunks: [...state.unlockedChunks, chunkId],
                        };
                    });
                    
                    return { success: true };
                },
                
                // ========== IS CHUNK UNLOCKED ==========
                isChunkUnlocked: (chunkId: string) => {
                    return get().unlockedChunks.includes(chunkId);
                },
                
                // ========== GET CHUNK ==========
                getChunk: (chunkId: string) => {
                    return get().chunks[chunkId];
                },
                
                // ========== GET TILE AT GLOBAL POSITION ==========
                getTileAt: (globalX: number, globalY: number) => {
                    const { cx, cy, lx, ly } = globalToChunk(globalX, globalY);
                    const chunkId = `${cx},${cy}`;
                    const chunk = get().chunks[chunkId];
                    
                    if (!chunk) return null;
                    
                    return chunk.tiles[ly]?.[lx] || null;
                },
                
                // ========== UPDATE TILE ==========
                updateTile: (globalX: number, globalY: number, updates: Partial<TileData>) => {
                    const { cx, cy, lx, ly } = globalToChunk(globalX, globalY);
                    const chunkId = `${cx},${cy}`;
                    
                    set((state) => {
                        const chunk = state.chunks[chunkId];
                        if (!chunk) return state;
                        
                        const newChunk = {
                            ...chunk,
                            tiles: chunk.tiles.map((row, rowIndex) =>
                                rowIndex === ly
                                    ? row.map((tile, colIndex) =>
                                          colIndex === lx ? { ...tile, ...updates } : tile
                                      )
                                    : row
                            ),
                        };
                        
                        return {
                            chunks: {
                                ...state.chunks,
                                [chunkId]: newChunk,
                            },
                        };
                    });
                },
                
                // ========== INITIALIZE CHUNK ==========
                initializeChunk: (chunkId: string, cx: number, cy: number) => {
                    set((state) => {
                        // Don't overwrite existing chunks
                        if (state.chunks[chunkId]) return state;
                        
                        const newChunk: ChunkData = {
                            id: chunkId,
                            x: cx,
                            y: cy,
                            tiles: createEmptyTiles(),
                        };
                        
                        return {
                            chunks: {
                                ...state.chunks,
                                [chunkId]: newChunk,
                            },
                        };
                    });
                },
            }),
            {
                name: 'village-idle-grid',
            }
        )
    )
);
