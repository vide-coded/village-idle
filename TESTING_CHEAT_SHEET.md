# 🧪 Browser Testing Cheat Sheet

## Quick Reference Card for Day 5 Testing

---

## 📌 Essential Console Commands

### Load Test Helpers (Do This First!)
```javascript
// Copy entire DEBUG_HELPERS.js file and paste here
// Then use any command below
```

### Complete Research Instantly
```javascript
testHelpers.complete('agriculture_i')      // Agriculture I
testHelpers.complete('agriculture_ii')     // Agriculture II  
testHelpers.complete('agriculture_iii')    // Agriculture III
testHelpers.complete('forestry_i')         // Forestry I
testHelpers.complete('mining_i')           // Mining I
testHelpers.complete('grain_processing')   // Grain Processing (unlocks Bakery)
testHelpers.complete('advanced_woodworking') // Advanced Woodworking (unlocks Sawmill)
testHelpers.complete('organized_storage')  // Organized Storage (enables storage system)
```

### Check Current State
```javascript
testHelpers.showBonuses()              // Show all active production bonuses
testHelpers.showAvailableBuildings()   // Show unlocked buildings
testHelpers.showFeatures()             // Show unlocked features
testHelpers.testStorage()              // Show storage system status
testHelpers.testSave()                 // Check localStorage integrity
```

### Quick Scenarios
```javascript
testHelpers.scenario.allResearch()     // Complete all research
testHelpers.scenario.maxResources()    // Add 10000 of each resource
testHelpers.scenario.testBonuses()     // Test production bonuses
testHelpers.scenario.testUnlocks()     // Test building unlocks
testHelpers.scenario.testStorage()     // Test storage system
testHelpers.scenario.freshStart()      // Reset to fresh game
```

### Resource Manipulation
```javascript
testHelpers.addResources(10000)        // Add 10000 of each resource
testHelpers.clearResources()           // Set all resources to 0
```

### Direct Store Access
```javascript
testHelpers.research.completed         // Array of completed tech IDs
testHelpers.research.current           // Current research ID or null
testHelpers.research.progress          // Progress in seconds
testHelpers.resources.inventory        // Resource amounts
testHelpers.resources.storageCapacity  // Storage limits
testHelpers.buildings.buildings        // All buildings
testHelpers.villagers.villagers        // All villagers
```

---

## ✅ Test Checklist

### Category 1: Production Bonuses
```javascript
// Test Agriculture bonuses
testHelpers.complete('agriculture_i')    // +10% wheat
testHelpers.showBonuses()                // Verify: wheat +10%

testHelpers.complete('agriculture_ii')   // +15% wheat  
testHelpers.showBonuses()                // Verify: wheat +25%

testHelpers.complete('agriculture_iii')  // +20% wheat
testHelpers.showBonuses()                // Verify: wheat +45%

// Repeat for Forestry (wood) and Mining (stone)
```
- [ ] Agriculture I: +10% wheat ✅
- [ ] Agriculture II: +15% wheat (cumulative +25%) ✅
- [ ] Agriculture III: +20% wheat (cumulative +45%) ✅
- [ ] Forestry I: +10% wood ✅
- [ ] Mining I: +10% stone ✅
- [ ] Console logs show bonus application ✅
- [ ] Production rates visibly increase ✅

### Category 2: Building Unlocks
```javascript
// Test Bakery unlock
testHelpers.showAvailableBuildings()        // Bakery NOT here
testHelpers.complete('grain_processing')    // Unlock Bakery
testHelpers.showAvailableBuildings()        // Bakery NOW here

// Test Sawmill unlock  
testHelpers.complete('advanced_woodworking') // Unlock Sawmill
testHelpers.showAvailableBuildings()         // Sawmill NOW here
```
- [ ] Bakery locked before Grain Processing ✅
- [ ] Bakery unlocked after Grain Processing ✅
- [ ] Sawmill locked before Advanced Woodworking ✅
- [ ] Sawmill unlocked after Advanced Woodworking ✅
- [ ] Toast shows "Unlocked: [Building]" ✅

### Category 3: Feature Flags
```javascript
// Test Storage System
testHelpers.research.hasFeature('storage_system')  // false initially

testHelpers.complete('organized_storage')          // Enable storage
testHelpers.research.hasFeature('storage_system')  // true now

testHelpers.testStorage()                          // Show capacity limits
testHelpers.addResources(10000)                    // Try to overflow
testHelpers.testStorage()                          // Verify limits enforced
```
- [ ] hasFeature() returns false before research ✅
- [ ] Resources unlimited before research ✅
- [ ] hasFeature() returns true after research ✅
- [ ] Capacity limits enforced after research ✅
- [ ] Console warns when storage full ✅
- [ ] Production stops at capacity ✅

### Category 4: Save/Load Persistence
```javascript
// Test persistence
testHelpers.start('agriculture_i')     // Start research
testHelpers.research.progress          // Note progress (e.g., 30)

// RELOAD PAGE (F5)

testHelpers.research.current           // Should be 'agriculture_i'
testHelpers.research.progress          // Should be >= 30

testHelpers.testSave()                 // Verify localStorage
```
- [ ] Active research persists ✅
- [ ] Progress preserved ✅
- [ ] Completed research persists ✅
- [ ] LocalStorage data valid ✅
- [ ] Bonuses active after reload ✅

### Category 5: UI Notifications
```javascript
// Watch for toast notifications
testHelpers.complete('agriculture_i')
// Look for:
// - Toast appears in top-right
// - Shows "+10% wheat production"
// - Duration: 6 seconds
// - Sparkles on tech card in TechTree
```
- [ ] Toast notification appears ✅
- [ ] Correct effect description ✅
- [ ] Sparkle animation plays ✅
- [ ] Progress bar smooth ✅
- [ ] Shimmer effect visible ✅
- [ ] Remaining time shows ✅

### Category 6: Edge Cases
```javascript
// Test insufficient resources
testHelpers.clearResources()           // Set to 0
// Try to start Agriculture I via UI button
// Expected: Error toast

// Test multiple research  
testHelpers.start('agriculture_i')     // Start first
// Try to start forestry_i via UI button
// Expected: Error toast

// Test all complete
testHelpers.scenario.allResearch()     // Complete everything
// Open TechTree
// Expected: Graceful "All Complete" message
```
- [ ] Error on insufficient resources ✅
- [ ] Error on duplicate research ✅
- [ ] Prerequisites enforced ✅
- [ ] All-complete state graceful ✅

---

## 🎯 Expected Console Output Examples

### Successful Bonus Application
```
🔬 Research Bonus Applied: wheat | Base: 10.00 | Bonus: +10% | Final: 11.00
```

### Storage Full Warning
```
[Storage] wheat storage full (1000/1000)
```

### Storage Limited
```
[Storage] wheat limited to 50 (capacity: 1000)
```

### Research Completion
```
[Research] Completed: agriculture_i
```

---

## 🐛 Signs of Problems

### ❌ BAD - Bonuses Not Working
```javascript
testHelpers.showBonuses()
// Shows: (empty or 0%)
// But research is completed
```
**Fix**: Check production calculation in productionUtils.ts

### ❌ BAD - Buildings Not Unlocking
```javascript
testHelpers.complete('grain_processing')
testHelpers.showAvailableBuildings()
// Bakery still not in list
```
**Fix**: Check buildingRequirements.ts

### ❌ BAD - Storage Not Enforcing
```javascript
testHelpers.complete('organized_storage')
testHelpers.addResources(10000)
testHelpers.resources.inventory.wheat
// Returns: 10000 (but capacity is 1000)
```
**Fix**: Check resourceStore.ts addResource method

### ❌ BAD - Console Errors
```
❌ TypeError: Cannot read property 'getTechBonuses' of undefined
```
**Document**: Note in TEST_REPORT.md

---

## 📊 Recording Results

After each test, update `TEST_REPORT.md`:

```markdown
#### Test 1.1: Agriculture I Bonus
- **Status**: ✅ Pass
- **Result**: Bonus correctly applied, console shows +10%
- **Notes**: Production increased as expected

#### Test 2.1: Bakery Unlock
- **Status**: ❌ Fail  
- **Result**: Bakery appeared before completing research
- **Notes**: Building filtering broken, needs fix
```

---

## 🚨 Critical Tests (Must Pass!)

1. **Production Bonuses Apply** - Agriculture I increases wheat by 10%
2. **Building Unlocks Work** - Bakery locked, then unlocks after research
3. **Storage System Activates** - Feature flag toggles correctly
4. **Save/Load Works** - Research persists through reload
5. **No Console Errors** - Clean console during normal gameplay

---

## 💡 Quick Debugging

### If test fails, check:
```javascript
// 1. Is research actually completed?
testHelpers.research.completed.includes('agriculture_i')

// 2. Are bonuses calculated?
testHelpers.research.getTechBonuses()

// 3. Is feature flag set?
testHelpers.research.hasFeature('storage_system')

// 4. What's in localStorage?
testHelpers.testSave()

// 5. What buildings are available?
testHelpers.showAvailableBuildings()
```

---

## ⏱️ Time Budget

- Setup & Load Helpers: 5 min
- Production Bonuses: 15 min
- Building Unlocks: 10 min  
- Feature Flags: 15 min
- Persistence: 10 min
- UI Notifications: 10 min
- Edge Cases: 10 min
- **Total**: ~75 minutes

---

## 🎯 Done When

- [ ] All checklists above completed
- [ ] TEST_REPORT.md fully updated
- [ ] Any bugs documented
- [ ] No critical errors found
- [ ] Ready for Day 6

---

**Print this or keep it open while testing!** 🧪✨
