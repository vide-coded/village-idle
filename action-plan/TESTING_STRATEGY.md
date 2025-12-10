# 🧪 Testing Strategy - Village Idle Game

**Purpose**: Ensure all fixes work correctly and don't break existing functionality

---

## 📋 Testing Approach

### Philosophy:
- **Test as you build** - Don't save all testing for the end
- **Manual testing first** - Automated tests later (MVP doesn't need them)
- **User perspective** - Test like a player, not just a developer
- **Edge cases matter** - Test the unhappy paths too

---

## 🎯 Testing Levels

### 1. Unit Testing (Developer Self-Test)

**When**: During development of each issue  
**Who**: Developer implementing the fix  
**Time**: Ongoing

**Approach**:
```typescript
// For utility functions:
console.log('Testing calculateProduction...');
const result = calculateProduction(testBuilding, 1.0, 60000);
console.assert(result > 0, 'Production should be positive');

// For store actions:
const initialCount = useResourceStore.getState().inventory.wheat;
useResourceStore.getState().addResource('wheat', 100);
const newCount = useResourceStore.getState().inventory.wheat;
console.assert(newCount === initialCount + 100, 'Wheat should increase by 100');
```

**Tools**:
- Browser console
- React DevTools
- Zustand DevTools
- Console.log debugging

---

### 2. Integration Testing (Feature Complete)

**When**: After each issue is "done"  
**Who**: Developer + another team member  
**Time**: 30-60 minutes per issue

**Approach**: Test the entire feature end-to-end

---

### 3. System Testing (Sprint Complete)

**When**: End of each sprint  
**Who**: Entire team  
**Time**: Half day

**Approach**: Full game walkthrough

---

### 4. Acceptance Testing (MVP Complete)

**When**: After Sprint 3  
**Who**: Product owner + external testers  
**Time**: 2-3 days

**Approach**: Real-world usage scenarios

---

## 📝 Issue-Specific Test Plans

### ISSUE_007: Debug Mode Toggle

**Unit Tests**:
- [ ] Debug panel opens with Ctrl+Shift+D
- [ ] Each toggle changes state correctly
- [ ] Settings persist during session
- [ ] Panel only shows in development

**Integration Tests**:
```
Scenario: Toggle Schedule Checks
1. Open debug panel
2. Enable "Disable Schedule Checks"
3. Try to assign villager with invalid schedule
4. Verify: Assignment succeeds with warning
5. Disable "Disable Schedule Checks"
6. Try again with invalid schedule
7. Verify: Assignment fails with error
```

**Edge Cases**:
- [ ] Multiple tabs open (state sync?)
- [ ] Toggling during active production
- [ ] Switching between debug modes rapidly

---

### ISSUE_008: Transformation Building Consumption

**Unit Tests**:
- [ ] `hasInputResources()` returns correct boolean
- [ ] `getProductionLimitFromInputs()` calculates correctly
- [ ] `consumeInputResources()` removes correct amounts

**Integration Tests**:
```
Scenario: Bakery Consumes Wheat
1. Build a bakery (Level 1)
2. Add 1000 wheat to inventory
3. Assign a villager to bakery
4. Wait 1 minute (or use fast production)
5. Check console logs for consumption messages
6. Verify: Wheat decreases, bread increases
7. Verify: Ratio is 1:1 (or configured ratio)

Scenario: Production Stops Without Input
1. Build bakery with assigned villager
2. Set wheat to 10 (less than needed)
3. Wait for production attempt
4. Verify: Production stops
5. Verify: Console shows "missing input resources"
6. Add wheat
7. Verify: Production resumes
```

**Edge Cases**:
- [ ] Zero input resources
- [ ] Partial input (enough for some production)
- [ ] Multiple transformation buildings running
- [ ] Debug mode bypass works

**Performance**:
- [ ] 10+ transformation buildings don't lag
- [ ] Production loop remains smooth

---

### ISSUE_009: Research Effects Applied

**Unit Tests**:
- [ ] `getTechBonuses()` returns correct bonuses
- [ ] `getUnlockedBuildings()` returns correct list
- [ ] Bonus calculation applies correctly

**Integration Tests**:
```
Scenario: Production Bonus Applies
1. Note current wheat production rate
2. Complete "Agriculture I" research (+10% wheat)
3. Check console for research bonus log
4. Compare new production rate
5. Verify: Rate increased by 10%

Scenario: Building Unlock
1. Verify bakery NOT in build menu
2. Complete research that unlocks bakery
3. Verify: Bakery now appears in build menu
4. Build a bakery
5. Verify: It functions correctly

Scenario: Multiple Bonuses Stack
1. Complete Agriculture I (+10% wheat)
2. Complete Agriculture II (+15% wheat)
3. Verify: Total bonus is +25% (or multiplicative)
```

**Edge Cases**:
- [ ] Complete research while production running
- [ ] Multiple techs affecting same resource
- [ ] Unlocking already available buildings (should be fine)
- [ ] Research completion notification appears

---

### ISSUE_006: Schedule Validation Fix

**Unit Tests**:
- [ ] `validateScheduleCompliance()` returns correct results
- [ ] Weekday hours calculated correctly
- [ ] Weekend hours calculated correctly

**Integration Tests**:
```
Scenario: Weekday-Only Schedule
1. Create schedule: Mon-Fri 8am-5pm (35h)
2. Verify: Validation passes
3. Message: "Schedule valid: 35h weekdays"

Scenario: Weekend Hours Don't Count
1. Create schedule: Mon-Fri 8am-5pm (35h)
2. Add: Saturday 8am-12pm (4h)
3. Verify: Validation shows warning about weekend work
4. Verify: Weekday count is still 35h, not 39h

Scenario: Weekday Limit Exceeded
1. Create schedule: Mon-Fri 8am-6pm (45h)
2. Verify: Validation fails
3. Message: "Weekday work hours exceed limit: 45h/35h"
```

**Edge Cases**:
- [ ] All weekend schedule (should fail)
- [ ] Exactly 35h weekdays (should pass)
- [ ] 34.9h weekdays (should pass)
- [ ] Mixed valid/invalid days

---

### ISSUE_001: Firebase Persistence

**Unit Tests**:
- [ ] `saveGameToCloud()` returns success
- [ ] `loadGameFromCloud()` retrieves data
- [ ] `restoreGameState()` applies data correctly

**Integration Tests**:
```
Scenario: Auto-Save
1. Sign in (anonymous or email)
2. Make changes (build, assign villagers)
3. Wait 30 seconds
4. Check console for "Game saved to cloud"
5. Check Firestore console for save data
6. Verify: lastSaveTime updated

Scenario: Save and Restore
1. Sign in
2. Build 3 buildings
3. Recruit 2 villagers
4. Assign them to jobs
5. Complete a research
6. Wait for auto-save
7. Close browser completely
8. Reopen game
9. Verify: All 3 buildings present
10. Verify: 2 villagers with correct assignments
11. Verify: Research still unlocked

Scenario: Conflict Resolution
1. Play on Device A
2. Make changes
3. Close without saving (disconnect first)
4. Play on Device B
5. Make different changes
6. Save on Device B
7. Reconnect Device A
8. Reload
9. Verify: Conflict prompt appears
10. Choose cloud save
11. Verify: Device B changes loaded
```

**Edge Cases**:
- [ ] No internet connection (save fails gracefully)
- [ ] Firestore rules block save (auth error)
- [ ] Corrupted save data (error handling)
- [ ] Very large save files (10+ villagers, 50+ buildings)
- [ ] Multiple tabs open simultaneously

**Security Tests**:
- [ ] Can't access another user's save
- [ ] Firestore rules enforced
- [ ] Auth required for save/load

---

### ISSUE_005: Circular Dependency Fix

**Unit Tests**:
- [ ] `calculateStorageCapacity()` works without imports
- [ ] `calculateAllResourceLimits()` returns correct values

**Integration Tests**:
```
Scenario: Resource Limits Calculate
1. Note initial storage capacity (100 base)
2. Build a warehouse (adds capacity)
3. Verify: Limits increased correctly
4. Build multiple warehouses
5. Verify: Limits stack correctly

Scenario: No Circular Dependencies
1. Run: npx madge --circular src/
2. Verify: "No circular dependencies found!"
3. Build: npm run build
4. Verify: No warnings about circular imports
```

**Edge Cases**:
- [ ] Zero storage buildings (base capacity only)
- [ ] 10+ storage buildings (large numbers)
- [ ] Building removed (capacity decreases)

---

### ISSUE_002: Game Settings

**Unit Tests**:
- [ ] `updateSettings()` changes specific setting
- [ ] `toggleSetting()` flips boolean
- [ ] `resetSettings()` restores defaults

**Integration Tests**:
```
Scenario: Settings Persist
1. Open settings panel
2. Change sound volume to 50%
3. Toggle music off
4. Close settings
5. Refresh page
6. Open settings
7. Verify: Sound still 50%, music still off

Scenario: Settings Apply
1. Enable "Confirm Building Demolition"
2. Try to demolish a building
3. Verify: Confirmation dialog appears
4. Disable setting
5. Try to demolish
6. Verify: Demolishes without confirm

Scenario: Debug Settings
1. Open debug panel
2. Enable "God Mode"
3. Verify: Resources don't decrease
4. Disable "God Mode"
5. Verify: Normal behavior resumes
```

**Edge Cases**:
- [ ] Rapid setting changes
- [ ] Invalid values (volume > 100)
- [ ] Settings saved to Firebase
- [ ] Settings load from Firebase

---

### ISSUE_004: Building Storage

**Unit Tests**:
- [ ] `addToStorage()` adds correctly
- [ ] `collectFromStorage()` transfers to global
- [ ] `toggleAutoCollect()` changes setting

**Integration Tests**:
```
Scenario: Storage Accumulates
1. Build wheat farm with storage
2. Assign villager
3. Wait for production
4. Verify: Storage fills up
5. Verify: Global inventory doesn't increase
6. Click "Collect All"
7. Verify: Storage empties
8. Verify: Global inventory increases

Scenario: Storage Full
1. Build farm with small storage
2. Let it fill to 100%
3. Verify: Production stops
4. Verify: Warning shown in UI

Scenario: Auto-Collect
1. Build farm with storage
2. Enable "Auto-collect at 90%"
3. Let storage fill to 90%
4. Verify: Automatically collects
5. Verify: Storage empties to global
```

**Edge Cases**:
- [ ] Storage at exactly capacity
- [ ] Multiple buildings auto-collecting simultaneously
- [ ] Collecting empty storage (no error)
- [ ] Building demolished with full storage (items lost?)

---

### ISSUE_010: TypeScript Types

**Unit Tests**:
```bash
# Run TypeScript compiler
npm run build

# Should complete with 0 errors
# Check output for any warnings
```

**Integration Tests**:
```
Verification Checklist:
1. VSCode autocomplete works better
2. Hover over variables shows correct types
3. Invalid type assignments show errors
4. Refactoring is safer (renames work)
```

**Edge Cases**:
- [ ] Generic functions typed correctly
- [ ] Union types work as expected
- [ ] Nullable types handled properly

---

### ISSUE_011: Home Assignment

**Unit Tests**:
- [ ] `assignHome()` assigns correctly
- [ ] `unassignHome()` clears homeId
- [ ] `getResidents()` returns correct list

**Integration Tests**:
```
Scenario: Assign Villager to Home
1. Build a house (capacity: 4)
2. Recruit villager
3. Open villager panel
4. Click "Assign" for house
5. Verify: Villager homeId set
6. Verify: House shows villager in residents

Scenario: House Full
1. Build house (capacity: 4)
2. Assign 4 villagers
3. Try to assign 5th villager
4. Verify: Error shown "Building is full"

Scenario: Unassign Home
1. Villager assigned to house
2. Click "Unassign Home"
3. Verify: Villager homeId cleared
4. Verify: House no longer shows villager
```

**Edge Cases**:
- [ ] Villager moves between houses
- [ ] House demolished with residents (should unassign)
- [ ] Auto-assign feature works
- [ ] Multiple villagers assigned simultaneously

---

### ISSUE_003: Grid Chunk Bug

**Unit Tests**:
- [ ] `unlockChunk()` creates all cells atomically
- [ ] No intermediate state visible

**Integration Tests**:
```
Scenario: Rapid Chunk Unlocking
1. Unlock 5 chunks rapidly (via debug or cheats)
2. Verify: All cells initialized
3. Verify: No missing cells
4. Verify: Grid renders correctly

Scenario: Edge Case
1. Unlock chunk at boundary (0,0)
2. Unlock adjacent chunks
3. Verify: No gaps or overlaps
4. Verify: Buildings can be placed anywhere
```

**Edge Cases**:
- [ ] Unlocking same chunk twice (should be idempotent)
- [ ] Very large grid (10x10 chunks)
- [ ] Performance with many cells

---

## 🚀 Sprint-Level Testing

### Sprint 1 Integration Test:

**Complete Game Flow**:
```
1. Start game
2. Open debug panel (Ctrl+Shift+D)
3. Verify: Can toggle settings
4. Build wheat farm
5. Recruit villager
6. Create schedule: Mon-Fri 8am-5pm
7. Verify: Validation passes
8. Add Saturday work
9. Verify: Validation warns but doesn't count toward 35h
10. Assign villager to farm
11. Wait for wheat production
12. Build bakery
13. Assign villager to bakery
14. Verify: Wheat consumed, bread produced
15. Complete "Agriculture I" research
16. Verify: Wheat production increases
17. Console shows +10% bonus
```

**Pass Criteria**:
- [ ] All features work together
- [ ] No errors in console
- [ ] Game feels playable
- [ ] No obvious bugs

---

### Sprint 2 Integration Test:

**Save/Load Flow**:
```
1. Sign in to Firebase
2. Make all changes from Sprint 1
3. Wait for auto-save (30s)
4. Close browser
5. Reopen game
6. Verify: All changes persisted
7. Open settings
8. Change various settings
9. Verify: Settings apply immediately
10. Save and reload
11. Verify: Settings persisted
```

**Pass Criteria**:
- [ ] Cloud save/load works
- [ ] Settings work and persist
- [ ] No data loss
- [ ] Performance acceptable

---

### Sprint 3 Integration Test:

**Full Game Experience**:
```
1. Start new game
2. Build production chain:
   - Wheat farm (with storage)
   - Bakery (consumes wheat)
3. Wait for storage to fill
4. Collect manually
5. Enable auto-collect
6. Build houses
7. Recruit villagers
8. Assign to homes
9. Assign to jobs
10. Complete research tree
11. Verify: All bonuses apply
12. Check TypeScript build
13. Verify: No errors
14. Test edge cases (full storage, no resources, etc.)
```

**Pass Criteria**:
- [ ] All features work together
- [ ] No critical bugs
- [ ] Performance good (60fps)
- [ ] Ready for external testing

---

## 🐛 Bug Reporting Template

When you find a bug during testing:

```markdown
## Bug Report

**Issue**: [Brief description]

**Severity**: [Critical/High/Medium/Low]

**Steps to Reproduce**:
1. Step 1
2. Step 2
3. Step 3

**Expected Behavior**:
[What should happen]

**Actual Behavior**:
[What actually happened]

**Console Errors**:
```
[Paste any errors]
```

**Screenshots**:
[If applicable]

**Environment**:
- Browser: [Chrome 120, Firefox 121, etc.]
- OS: [Windows 11, macOS 14, etc.]
- Branch: [feat/issue-XXX]
```

---

## ✅ Definition of Done

An issue is "Done" when:

- [ ] Code implemented per spec
- [ ] Unit tests passed (manual)
- [ ] Integration tests passed
- [ ] No console errors
- [ ] Code reviewed and approved
- [ ] Merged to main branch
- [ ] Documented in PR
- [ ] Acceptance criteria met

---

## 📊 Test Coverage Goals

### MVP (End of Sprint 3):
- **Manual Testing**: 100% of features
- **Integration Testing**: All user flows
- **Edge Case Testing**: Critical paths
- **Automated Testing**: 0% (defer to post-MVP)

### Post-MVP (Future):
- **Unit Tests**: 70%+ coverage
- **Integration Tests**: Key flows automated
- **E2E Tests**: Critical user journeys
- **Performance Tests**: Load testing

---

## 🎓 Testing Best Practices

### DO:
✅ Test on multiple browsers (Chrome, Firefox, Safari)  
✅ Test with different data scales (1 building vs 50)  
✅ Test edge cases and error conditions  
✅ Document bugs clearly  
✅ Retest after fixes  

### DON'T:
❌ Skip testing to "save time"  
❌ Only test the happy path  
❌ Ignore console warnings  
❌ Test only on your dev machine  
❌ Assume it works if it builds  

---

## 🚀 Ready to Test!

Remember: **Testing is not a separate phase—it's part of development.**

Test early, test often, test realistically!
