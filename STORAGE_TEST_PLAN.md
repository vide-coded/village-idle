# Storage System Test Plan

## Manual Testing Checklist

### Pre-Test Setup
1. Start dev server: `npm run dev`
2. Open browser to `http://localhost:5173`
3. Open browser console (F12) to see storage warnings

### Test 1: Initial State (No Storage Feature)
**Expected**: Resources have unlimited capacity (∞)

- [ ] Check ResourceBar at top of screen
- [ ] Verify all resources show `X/∞` format
- [ ] Hover over resource to see tooltip
- [ ] Tooltip should NOT show storage info
- [ ] Resource bar color should be BLUE (not purple)

### Test 2: Research Storage Technology
**Steps**:
1. Click on Research tab (🔬 button)
2. Find "Système de Stockage" technology (Tier 1)
3. Verify cost: 100 wood, 50 stone
4. Click "Rechercher" button
5. Wait 60 seconds for research to complete

**Expected**:
- [ ] Research starts (purple progress bar appears)
- [ ] After 60s, research completes
- [ ] Notification appears (if implemented)
- [ ] Technology card changes to green with checkmark

### Test 3: Storage Feature Activated
**Expected**: After completing storage research

- [ ] ResourceBar updates automatically (no refresh needed)
- [ ] Resources now show actual capacity instead of ∞
- [ ] Resource bar color changes to PURPLE
- [ ] Hover tooltip shows "🗄️ Stockage: X restant"
- [ ] Console should NOT show storage warnings yet

### Test 4: Fill Storage to Capacity
**Steps**:
1. Build multiple wheat farms to produce wheat
2. Wait for production cycles
3. Watch wheat counter increase

**Expected**:
- [ ] When wheat approaches capacity, bar fills up
- [ ] When wheat reaches capacity:
  - Resource count turns RED
  - Warning icon (⚠️) appears in tooltip
  - Tooltip shows "⚠️ Stockage plein!"
  - Console shows: `[Storage] wheat storage full (X/X)`
- [ ] Additional wheat production is blocked
- [ ] Console shows: `[Storage] wheat limited to 0 (capacity: X)`

### Test 5: Multiple Resource Types
**Steps**:
1. Build different production buildings (forest, stone mine)
2. Verify each resource type respects storage capacity

**Expected**:
- [ ] Each resource has independent storage capacity
- [ ] Wood storage full doesn't affect wheat storage
- [ ] All resource types show purple bar when storage active

### Test 6: Save/Load Persistence
**Steps**:
1. Fill some resources to capacity
2. Refresh page (F5)

**Expected**:
- [ ] Storage system still active (research remembered)
- [ ] Resource amounts preserved
- [ ] Storage capacity values preserved
- [ ] Purple bars still showing

### Test 7: Technology Effects Display
**Expected in TechTree**:
- [ ] Storage technology shows effects:
  - "✨ Débloque: storage_system"
  - "✨ Débloque: resource_storage"
- [ ] Other new technologies visible:
  - Construction Techniques (Tier 2)
  - Advanced Tools (Tier 3)
  - Organization (Tier 3)

### Test 8: Feature Flag Function
**Browser Console Test**:
```javascript
// Test hasFeature function
window.__ZUSTAND_DEVTOOLS__.useResearchStore.getState().hasFeature('storage_system')
// Should return: false (before research), true (after research)
```

**Expected**:
- [ ] Before research: returns `false`
- [ ] After research: returns `true`
- [ ] Feature check is instant (no delay)

## Bug Checklist

### Known Issues to Watch For
- [ ] Storage limits showing when they shouldn't (feature not unlocked)
- [ ] Infinite capacity (∞) showing when storage IS unlocked
- [ ] Resource bar not updating color (blue vs purple)
- [ ] Console errors when adding resources
- [ ] Storage not respecting actual capacity values
- [ ] Tooltip showing wrong information

### Edge Cases
- [ ] What happens if storage tech completes while resources full?
- [ ] What happens if you try to add 100 resources but only 50 capacity?
- [ ] Does production stop completely or produce partial amount?
- [ ] Are warnings helpful or spammy in console?

## Success Criteria

✅ **Day 3 is complete when**:
1. Storage system doesn't activate until research complete
2. Resources respect storage capacity after feature unlock
3. UI clearly shows storage state (color, tooltip, warnings)
4. Console warnings are informative but not excessive
5. Feature flags work reliably via `hasFeature()` method
6. Save/load preserves storage state correctly
7. No TypeScript errors or console errors
8. Code is clean, documented, and follows patterns

## Notes for Tester

- Storage capacity values are currently set to Infinity in the code
- You may need to manually set capacity values in store for testing:
  ```typescript
  // In browser console:
  window.__ZUSTAND_DEVTOOLS__.useResourceStore.getState().storageCapacity.wheat = 100
  ```
- Future work: Add technologies that INCREASE storage capacity
- Future work: Add warehouse buildings that provide storage bonuses

## Test Report Template

**Tester**: _________  
**Date**: _________  
**Browser**: _________

### Results
- Tests Passed: __ / 8
- Bugs Found: __ 
- Critical Issues: __
- Status: ✅ PASS | ⚠️ PASS WITH ISSUES | ❌ FAIL

### Issues Found
1. Issue description
   - Severity: Critical/Major/Minor
   - Steps to reproduce
   - Expected vs Actual

### Recommendations
- 

---

**Remember**: This is the foundation for the entire feature flag system. Future features (building_efficiency, automation, etc.) will use the same pattern!
