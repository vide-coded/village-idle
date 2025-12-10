export interface GridState {
    chunks: Record<string, ChunkData>; // Key: "x,y" (ex: "0,0")
    unlockedChunks: string[]; // List of unlocked chunk IDs
}

export interface ChunkData {
    id: string; // "x,y"
    x: number; // Global X coordinate of the chunk
    y: number; // Global Y coordinate of the chunk
    tiles: TileData[][]; // 16x16 array
}

export interface TileData {
    x: number; // Local X in chunk (0-15)
    y: number; // Local Y in chunk (0-15)
    type: 'empty' | 'road' | 'building' | 'obstacle';
    buildingId?: string;
    roadType?: 'dirt' | 'paved' | 'fast' | 'magic';
    variant?: number; // For visual variation
}

export const CHUNK_SIZE = 16;
export const TILE_SIZE = 64; // Visual size in pixels (isometric or top-down)
