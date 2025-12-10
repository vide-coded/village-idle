# 📋 Phase 3 - Manual Testing Guide

**Purpose**: Step-by-step guide for manual testing of research system  
**Estimated Time**: 2-3 hours for complete testing  
**Prerequisites**: Dev server running at http://localhost:5173

---

## 🚀 Quick Start

1. **Start the dev server** (if not running):
   ```bash
   npm run dev
   ```

2. **Open browser**: Navigate to http://localhost:5173

3. **Open DevTools**: Press `F12` or `Ctrl+Shift+I`

4. **Run automated tests** (optional but recommended first):
   - Open Console tab
   - Copy contents of `BROWSER_TEST_SCRIPT.js`
   - Paste into console and press Enter
   - Review results

5. **Follow manual test scenarios below**

---

## 🧪 Test Scenario 1: Production Bonuses

### Objective
Verify that completing research increases production rates for resources.

### Setup
1. Start a fresh game or ensure you have at least one wheat farm
2. Assign a villager to the wheat farm
3. Ensure villager is currently in "work" schedule (check game time)

### Test Steps

#### Step 1.1: Baseline Production (No Research)
1. Open TechTree (click Research button)
2. Note: Agriculture I should be available but NOT completed
3. Open Resource panel
4. Record current wheat production rate (visible in UI)
5. Wait for one production tick (10 seconds)
6. Verify wheat increased by expected amount
7. **Expected**: Base production rate (no bonuses)

#### Step 1.2: Agriculture I Bonus (+10% Wheat)
1. Ensure you have resources: 100 wheat, 50 wood
2. Click "Research" on Agriculture I
3. Wait for research to complete (60 seconds) OR use console to complete instantly:
   ```javascript
   useResearchStore.getState().completeResearch('agriculture_i')
   ```
4. **Expected**: 
   - Toast notification appears: "Research Complete! +10% wheat production"
   - Sparkle animation on Agriculture I card
   - Card shows green checkmark

5. Check console logs for bonus application:
   ```
   🔬 Research Bonus Applied: wheat | Base: X | Bonus: +10% | Final: Y
   ```

6. Wait for next production tick (10 seconds)
7. Verify wheat production increased by ~10%
8. **Expected**: Wheat gain should be 10% higher than baseline

#### Step 1.3: Agriculture II Bonus (+15% Wheat, Stacks)
1. Complete Agriculture II research
   ```javascript
   useResearchStore.getState().completeResearch('agriculture_ii')
   ```
2. **Expected**: Total bonus is now +25% (10% + 15%)
3. Check console logs confirm cumulative bonus
4. Wait for production tick
5. **Expected**: Wheat gain ~25% higher than baseline

#### Step 1.4: Agriculture III Bonus (+20% Wheat, Stacks)
1. Complete Agriculture III research
2. **Expected**: Total bonus is now +45% (10% + 15% + 20%)
3. Verify console shows cumulative bonus
4. **Expected**: Wheat gain ~45% higher than baseline

#### Step 1.5: Other Resource Bonuses
Repeat for:
- **Forestry I**: +10% wood production (requires forest building)
- **Mining I**: +10% stone production (requires stone mine)

### Success Criteria
- ✅ Bonuses stack cumulatively
- ✅ Console logs show bonus calculation
- ✅ Production rates visibly increase
- ✅ Toast notifications show correct percentages

---

## 🧪 Test Scenario 2: Building Unlocks

### Objective
Verify that buildings unlock after completing prerequisite research.

### Test Steps

#### Step 2.1: Bakery Locked (Before Research)
1. Open Build Menu (click Build button)
2. Look for Bakery in the list
3. **Expected**: Bakery should either:
   - Not appear in list (filtered out)
   - Show with lock overlay and "Requires: Grain Processing" text

#### Step 2.2: Bakery Unlocked (After Research)
1. Complete Grain Processing research:
   ```javascript
   useResearchStore.getState().completeResearch('grain_processing')
   ```
2. **Expected**: Toast shows "Unlocked: Bakery"
3. Open Build Menu again
4. **Expected**: Bakery now appears without lock, can be placed

#### Step 2.3: Sawmill Unlock
1. Check sawmill is locked initially
2. Complete Advanced Woodworking research:
   ```javascript
   useResearchStore.getState().completeResearch('advanced_woodworking')
   ```
3. **Expected**: Sawmill unlocks and appears in Build Menu

#### Step 2.4: Multiple Buildings Unlock
1. Complete Organized Storage research
2. **Expected**: 
   - Warehouse unlocks
   - Granary unlocks
   - Toast shows multiple unlocks

### Success Criteria
- ✅ Locked buildings don't appear or show lock overlay
- ✅ Unlocked buildings appear in menu
- ✅ Toast notifications show unlocks
- ✅ Can place unlocked buildings

---

## 🧪 Test Scenario 3: Feature Flags (Storage System)

### Objective
Verify that storage system activates after research and enforces capacity limits.

### Test Steps

#### Step 3.1: Before Storage Research
1. Open console and check:
   ```javascript
   useResearchStore.getState().hasFeature('storage_system')
   // Expected: false
   ```
2. Check resource capacity:
   ```javascript
   useResourceStore.getState().storageCapacity.wheat
   // Expected: Infinity (unlimited)
   ```
3. Add large amount of wheat:
   ```javascript
   useResourceStore.getState().addResource('wheat', 10000)
   ```
4. **Expected**: Wheat can exceed 1000 (no limit)

#### Step 3.2: Complete Storage Research
1. Complete Organized Storage:
   ```javascript
   useResearchStore.getState().completeResearch('organized_storage')
   ```
2. **Expected**: Toast shows "Feature Unlocked: Storage System"

#### Step 3.3: After Storage Research
1. Check feature flag:
   ```javascript
   useResearchStore.getState().hasFeature('storage_system')
   // Expected: true
   ```
2. Check capacity is now limited:
   ```javascript
   useResourceStore.getState().storageCapacity.wheat
   // Expected: A finite number (base limit or calculated from buildings)
   ```

#### Step 3.4: Storage Limit Enforcement
1. Set wheat to near capacity:
   ```javascript
   const capacity = useResourceStore.getState().storageCapacity.wheat
   useResourceStore.getState().addResource('wheat', capacity - 10)
   ```
2. Try to add more than remaining space:
   ```javascript
   useResourceStore.getState().addResource('wheat', 100)
   ```
3. Check console for warning: `[Storage] wheat limited to X (capacity: Y)`
4. Verify wheat does not exceed capacity:
   ```javascript
   useResourceStore.getState().inventory.wheat <= capacity
   ```

#### Step 3.5: Production Stops at Capacity
1. Set wheat to exactly capacity
2. Wait for production tick
3. **Expected**: 
   - Console shows: `[Storage] wheat storage full`
   - Wheat does not increase beyond capacity
   - Production is wasted (this is expected behavior)

### Success Criteria
- ✅ Feature flag correctly toggles storage system
- ✅ Capacity limits enforced after activation
- ✅ Console warnings shown when hitting limits
- ✅ Production respects storage limits

---

## 🧪 Test Scenario 4: Save/Load Persistence

### Objective
Verify that research state persists through page reloads and browser sessions.

### Test Steps

#### Step 4.1: Save Active Research
1. Start Agriculture I research (don't complete it)
2. Wait until progress is ~30 seconds
3. Check progress:
   ```javascript
   useResearchStore.getState().progress
   // Note the value (e.g., 30)
   ```
4. **Reload the page** (F5)
5. Check research state after reload:
   ```javascript
   useResearchStore.getState().current === 'agriculture_i'
   useResearchStore.getState().progress >= 30
   ```
6. **Expected**: Research continues from where it left off

#### Step 4.2: Save Completed Research
1. Complete Agriculture I
2. **Reload the page** (F5)
3. Check completion persists:
   ```javascript
   useResearchStore.getState().completed.includes('agriculture_i')
   // Expected: true
   ```
4. Open TechTree
5. **Expected**: Agriculture I shows as completed (green checkmark)

#### Step 4.3: LocalStorage Inspection
1. Open DevTools → Application tab → Local Storage
2. Find key: `village-idle-research`
3. Click to view JSON
4. Verify structure:
   ```json
   {
     "state": {
       "completed": ["agriculture_i", ...],
       "current": "agriculture_ii",
       "progress": 45,
       "startTime": 1732291234567,
       ...
     },
     "version": 0
   }
   ```
5. **Expected**: All research state properly serialized

#### Step 4.4: Offline Research Completion (Advanced)
1. Start Agriculture I (60 second duration)
2. Wait 30 seconds
3. **Close browser tab completely**
4. Wait 60+ seconds
5. **Reopen browser tab**
6. **Expected**: Research should auto-complete on load
7. Check:
   ```javascript
   useResearchStore.getState().completed.includes('agriculture_i')
   // Expected: true
   ```

### Success Criteria
- ✅ Active research persists through reloads
- ✅ Progress continues from saved point
- ✅ Completed research persists
- ✅ Bonuses remain active after reload
- ✅ Offline research completes correctly

---

## 🧪 Test Scenario 5: UI Notifications

### Objective
Verify toast notifications and TechTree animations work correctly.

### Test Steps

#### Step 5.1: Research Completion Toast
1. Complete a research:
   ```javascript
   useResearchStore.getState().completeResearch('agriculture_i')
   ```
2. **Expected**: Toast notification appears in top-right
3. Check toast content:
   - Title: "Research Complete!"
   - Message includes effect description (e.g., "+10% wheat production")
   - Duration: 6 seconds
   - Success styling (green/blue)

#### Step 5.2: Multiple Effects in Toast
1. Complete Grain Processing (has bonus + unlock):
   ```javascript
   useResearchStore.getState().completeResearch('grain_processing')
   ```
2. **Expected**: Toast shows:
   - Production bonus: "+10% bread production"
   - Building unlock: "Unlocked: Bakery"

#### Step 5.3: TechTree Celebration Animation
1. Open TechTree
2. Complete a visible research
3. **Expected**: 
   - Sparkles appear on tech card
   - Sparkles spin and bounce
   - Animation lasts 3 seconds
   - Then disappears

#### Step 5.4: Progress Bar Animation
1. Start a research
2. Observe progress bar
3. **Expected**:
   - Bar fills smoothly (100ms update interval)
   - Gradient visible (blue to purple)
   - Shimmer effect moves across bar
   - Remaining time displayed (e.g., "45s remaining")

#### Step 5.5: Active Research Indicators
1. Start a research
2. Observe tech card
3. **Expected**:
   - Zap icon with ping animation
   - Card has pulse animation
   - Progress percentage shown
   - "Researching..." text

### Success Criteria
- ✅ Toast notifications appear on completion
- ✅ Toast content is accurate
- ✅ Celebration animations play
- ✅ Progress bar is smooth and polished
- ✅ Active research clearly indicated

---

## 🧪 Test Scenario 6: Edge Cases

### Objective
Verify error handling and edge cases are handled gracefully.

### Test Steps

#### Step 6.1: Insufficient Resources
1. Set resources to 0:
   ```javascript
   useResourceStore.setState({ 
     inventory: { wheat: 0, wood: 0, stone: 0, /* ... */ }
   })
   ```
2. Try to start Agriculture I (costs 100 wheat, 50 wood)
3. Click "Research" button
4. **Expected**:
   - Error toast appears: "Insufficient resources"
   - Research does NOT start
   - Optionally shows what's needed

#### Step 6.2: Multiple Research Attempts
1. Start Agriculture I
2. While Agriculture I is active, try to start Forestry I
3. **Expected**:
   - Error toast: "Research already in progress"
   - Forestry I does not start
   - Agriculture I continues normally

#### Step 6.3: Research Prerequisites Not Met
1. Fresh game (no completed research)
2. Try to start Agriculture II (requires Agriculture I)
3. **Expected**:
   - Agriculture II button is disabled
   - Shows "Requires: Agriculture I"
   - Cannot click to start

#### Step 6.4: All Research Completed
1. Complete all technologies (use console loop):
   ```javascript
   const allTechs = ['agriculture_i', 'agriculture_ii', 'agriculture_iii', 
                     'forestry_i', 'mining_i', 'grain_processing', 
                     'advanced_woodworking', 'organized_storage', /* ... */]
   allTechs.forEach(id => useResearchStore.getState().completeResearch(id))
   ```
2. Open TechTree
3. **Expected**:
   - All cards show as completed
   - Graceful "All research complete!" message
   - No broken UI or errors

#### Step 6.5: Page Load with Corrupted Data
1. Manually corrupt localStorage data:
   ```javascript
   localStorage.setItem('village-idle-research', '{invalid json')
   ```
2. Reload page
3. **Expected**:
   - Game handles error gracefully
   - Falls back to default state
   - No crashes or blank screens

### Success Criteria
- ✅ Error messages are clear and helpful
- ✅ Invalid actions prevented
- ✅ No crashes or console errors
- ✅ Graceful fallbacks for edge cases

---

## ✅ Post-Testing Checklist

After completing all scenarios:

- [ ] All production bonuses working
- [ ] All building unlocks working
- [ ] Storage system activates correctly
- [ ] Save/load persistence verified
- [ ] UI notifications appearing correctly
- [ ] No console errors during normal gameplay
- [ ] No visual glitches or broken UI
- [ ] Performance acceptable (smooth animations)
- [ ] Edge cases handled gracefully

---

## 📝 Report Your Findings

1. Document test results in `TEST_REPORT.md`
2. Update each test status (✅ Pass / ❌ Fail)
3. Note any bugs found with reproduction steps
4. Take screenshots of visual issues
5. Record console errors if any
6. Measure performance metrics if possible

---

## 🐛 Common Issues & Quick Fixes

### Issue: Bonuses Not Applying
**Fix**: Check console logs for bonus calculation. Verify research completed:
```javascript
useResearchStore.getState().completed
```

### Issue: Buildings Not Unlocking
**Fix**: Check building requirements match research IDs:
```javascript
useBuildingStore.getState().getAvailableBuildings()
```

### Issue: Storage Not Working
**Fix**: Verify feature flag active:
```javascript
useResearchStore.getState().hasFeature('storage_system')
```

### Issue: Notifications Not Appearing
**Fix**: Check Toast system initialized in App.tsx. Verify ToastProvider wraps app.

---

## 🎯 Next Steps After Testing

1. Fix critical bugs found
2. Update TEST_REPORT.md with findings
3. Mark Day 5 complete in CHECKLIST.md
4. Prepare for Day 6 (Notification System Polish)

---

**Happy Testing!** 🧪✨

If you find issues, document them clearly so they can be fixed efficiently.
