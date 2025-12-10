# Store Access Fix - Testing Infrastructure

## Issue Resolved ✅

**Problem**: Test scripts (BROWSER_TEST_SCRIPT.js and DEBUG_HELPERS.js) were attempting to access Zustand stores from the browser console, but stores were not globally exposed.

**Error**: `ReferenceError: useResearchStore is not defined`

## Solution Implemented

### 1. Modified `/src/main.tsx`

Added development-mode store exposure:

```typescript
// Expose stores to window for testing (DEV ONLY)
if (import.meta.env.DEV) {
  import('./store/researchStore').then(({ useResearchStore }) => {
    (window as any).useResearchStore = useResearchStore;
  });
  import('./store/resourceStore').then(({ useResourceStore }) => {
    (window as any).useResourceStore = useResourceStore;
  });
  // ... all 6 stores exposed
}
```

**Stores now accessible**:
- `window.useResearchStore` - Research state and tech tree
- `window.useResourceStore` - Resource inventory and storage
- `window.useBuildingStore` - Building management
- `window.useVillagerStore` - Villager management
- `window.useGameStore` - Game state
- `window.useGridStore` - Grid/tile system

### 2. Updated Test Scripts

Both test scripts now check for store availability and provide clear instructions if stores aren't exposed.

## How to Use

### 1. Start Dev Server

```bash
npm run dev
```

### 2. Open Browser Console

Navigate to http://localhost:5173 and open DevTools console

### 3. Verify Store Access

```javascript
// Check if stores are available
window.useResearchStore
// Should show: {subscribe: ƒ, getState: ƒ, setState: ƒ, ...}
```

### 4. Run Tests

#### Option A: Quick Debug Helpers

Paste the content of `DEBUG_HELPERS.js` into console:

```javascript
// After pasting, use helpers:
testHelpers.complete('agriculture_i')
testHelpers.showBonuses()
testHelpers.addResources(10000)
```

#### Option B: Automated Test Suite

Paste the content of `BROWSER_TEST_SCRIPT.js` into console:

```javascript
// Runs 10 automated tests:
// - Production bonus calculations
// - Building unlock verification
// - Feature flag system
// - Persistence checks
// - UI integration
// - Edge case handling
```

## Security Note

⚠️ **Stores are ONLY exposed in development mode**

The `if (import.meta.env.DEV)` check ensures stores are never exposed in production builds. This is safe for local testing but would be a security risk in production.

## Verification Checklist

- [x] main.tsx modified with dev-mode store exposure
- [x] All 6 stores exposed to window object
- [x] TypeScript compilation successful (no errors)
- [x] Dev server running without errors
- [x] Test scripts updated with fallback instructions
- [x] Console shows "🧪 DEV MODE: Stores exposed" message

## Next Steps

1. ✅ **Store Access Fixed** - Stores now globally accessible in dev mode
2. ⏳ **Run Automated Tests** - Execute BROWSER_TEST_SCRIPT.js
3. ⏳ **Run Manual Tests** - Follow MANUAL_TESTING_GUIDE.md
4. ⏳ **Document Results** - Update TEST_REPORT.md
5. ⏳ **Fix Bugs** - Address any issues found
6. ⏳ **Complete Day 5** - Mark testing phase complete

## Testing Workflow

```bash
# 1. Start server (if not already running)
npm run dev

# 2. Open browser
# Navigate to http://localhost:5173

# 3. Open console (F12)
# Verify stores available

# 4. Paste DEBUG_HELPERS.js
# Get quick testing functions

# 5. Run manual tests
# Follow MANUAL_TESTING_GUIDE.md

# 6. Paste BROWSER_TEST_SCRIPT.js
# Run automated test suite

# 7. Document results
# Update TEST_REPORT.md
```

## Troubleshooting

### Stores not found in console?

```javascript
// Check if in dev mode
console.log(import.meta.env.DEV) // Should be true

// Reload page
location.reload()

// Verify message in console
// Should see: "🧪 DEV MODE: Stores exposed to window for testing"
```

### TypeScript errors in console?

This is normal! The `.js` test files use `window.useResearchStore` which TypeScript doesn't know about. The code will still work at runtime.

## File Changes Summary

### Modified Files
- `/src/main.tsx` - Added dev-mode store exposure
- `BROWSER_TEST_SCRIPT.js` - Updated store access with checks
- `DEBUG_HELPERS.js` - Updated store access with checks

### No Changes Needed
- All store files (`/src/store/*.ts`) - Already correctly exported
- Test documentation - All still valid

---

**Status**: ✅ READY FOR TESTING  
**Blocker Removed**: Stores now accessible from browser console  
**Next Action**: Execute test suite (BROWSER_TEST_SCRIPT.js + MANUAL_TESTING_GUIDE.md)
