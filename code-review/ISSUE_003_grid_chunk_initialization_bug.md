# Issue 003: Grid Chunk Initialization Bug (FEATURE_002)

## 🚨 Severity: MEDIUM

## 📋 Feature Reference
**FEATURE_002_Grid_System** - Chunk Management

## 🔍 Issue Description

In `gridStore.ts`, the `unlockChunk` action has a logic flaw when initializing new chunks. It calls `initializeChunk` inside the action, but then tries to unlock the chunk using `set()` which may reference stale state.

### Problematic Code:

```typescript
// In unlockChunk action (line ~96-105)
// Initialize chunk if it doesn't exist
const [cx, cy] = chunkId.split(',').map(Number);
if (!state.chunks[chunkId]) {
    state.initializeChunk(chunkId, cx, cy);  // ⚠️ This mutates state directly
}

// Unlock chunk
set((state) => ({
    unlockedChunks: [...state.unlockedChunks, chunkId],
}));
```

### The Problem:

1. **State Mutation**: `state.initializeChunk()` is called, which triggers a `set()` internally
2. **Stale Reference**: The following `set()` may capture stale state before the first `set()` completes
3. **Race Condition**: In Zustand, calling multiple `set()` operations in sequence can cause issues if not done atomically

### Why This Works (But Shouldn't):

Currently it "works" because:
- The chunk initialization `set()` completes before the unlock `set()`
- But this is not guaranteed and violates Zustand best practices

## 📍 Affected Files

- `/src/store/gridStore.ts` - `unlockChunk` action (lines ~96-105)

## 🎯 Expected Implementation

Both operations (initialize + unlock) should happen in a **single atomic `set()` call**:

```typescript
unlockChunk: (chunkId: string) => {
    const state = get();
    
    // Check if already unlocked
    if (state.unlockedChunks.includes(chunkId)) {
        return { success: false, error: 'Chunk already unlocked' };
    }
    
    // RG-003: Check adjacency
    if (state.unlockedChunks.length > 0 && !isChunkAdjacent(chunkId, state.unlockedChunks)) {
        return { success: false, error: 'Chunk is not adjacent to any unlocked area' };
    }
    
    // Calculate cost
    const cost = calculateChunkCost(state.unlockedChunks.length + 1);
    
    // Check resources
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
    
    // FIXED: Single atomic update
    set((state) => {
        const [cx, cy] = chunkId.split(',').map(Number);
        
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
```

## 💡 Recommendation

### Option 1: Atomic Update (Preferred)
Implement the fix shown above - single `set()` call that handles both chunk creation and unlocking.

### Option 2: Remove Redundant initializeChunk Call
The `initializeChunk` action is only used in `unlockChunk`. Consider inlining its logic entirely.

### Option 3: Make initializeChunk Return Data
Instead of having `initializeChunk` call `set()`, make it return chunk data:

```typescript
createChunkData: (chunkId: string, cx: number, cy: number): ChunkData => {
    return {
        id: chunkId,
        x: cx,
        y: cy,
        tiles: createEmptyTiles(),
    };
},

// Then in unlockChunk:
const newChunk = state.chunks[chunkId] || get().createChunkData(chunkId, cx, cy);
```

## 🧪 Test Cases to Verify Fix

```typescript
// Test 1: Rapid chunk unlocking
test('unlocking multiple adjacent chunks rapidly should work', async () => {
    const { unlockChunk } = useGridStore.getState();
    
    // Add enough resources
    useResourceStore.getState().addResource('wood', 1000);
    useResourceStore.getState().addResource('stone', 1000);
    
    // Unlock chunks in quick succession
    const result1 = unlockChunk('0,1');
    const result2 = unlockChunk('1,0');
    const result3 = unlockChunk('0,-1');
    
    expect(result1.success).toBe(true);
    expect(result2.success).toBe(true);
    expect(result3.success).toBe(true);
    
    // All chunks should exist and be unlocked
    const state = useGridStore.getState();
    expect(state.chunks['0,1']).toBeDefined();
    expect(state.chunks['1,0']).toBeDefined();
    expect(state.chunks['0,-1']).toBeDefined();
    expect(state.unlockedChunks).toContain('0,1');
    expect(state.unlockedChunks).toContain('1,0');
    expect(state.unlockedChunks).toContain('0,-1');
});
```

## 📊 Impact Assessment

**Blocking**: No - Current code works in practice
**Workaround**: None needed currently
**User Impact**: None currently, but potential for bugs in edge cases
**Technical Debt**: Medium - Violates best practices, could cause issues in concurrent scenarios

## 🔗 Related Issues
- ISSUE_006 (Performance concerns with grid rendering)
