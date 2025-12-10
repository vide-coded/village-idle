# 🧪 Day 5 Testing - Quick Start Guide

**Status**: Testing Infrastructure Complete ✅  
**Server**: Running at http://localhost:5173  
**Ready to Test**: YES

---

## 🚀 Quick Start (5 Minutes)

1. **Open the game**: http://localhost:5173

2. **Open browser DevTools**: Press `F12` or `Ctrl+Shift+I`

3. **Load Debug Helpers**:
   - Go to Console tab
   - Open `DEBUG_HELPERS.js` in your editor
   - Copy entire contents
   - Paste in console and press Enter
   - You'll see: ✅ Test Helpers Loaded!

4. **Run Quick Tests**:
   ```javascript
   // Test complete research system
   testHelpers.scenario.allResearch()
   
   // Check production bonuses
   testHelpers.showBonuses()
   
   // Test storage system
   testHelpers.scenario.testStorage()
   ```

---

## 📋 Testing Resources Created

### 1. TEST_REPORT.md
- **30+ comprehensive test cases** organized into 6 categories
- Tests for production bonuses, building unlocks, feature flags
- Save/load persistence testing
- UI notifications testing
- Edge case scenarios
- Results tracking with ✅/❌ status

### 2. BROWSER_TEST_SCRIPT.js
- **Automated test suite** that runs in browser console
- Tests all core functionality automatically
- Generates pass/fail report
- Logs detailed results
- **Usage**: Copy → Paste in console → Press Enter

### 3. MANUAL_TESTING_GUIDE.md
- **Step-by-step testing scenarios** for manual validation
- 6 major test scenarios with detailed steps
- Expected results for each test
- Screenshots and visual verification guidance
- Troubleshooting tips

### 4. DEBUG_HELPERS.js
- **Quick testing utilities** for console
- Shortcuts for completing research
- Resource manipulation helpers
- Save/load testing tools
- Pre-built test scenarios
- **Usage**: Paste in console, use `testHelpers.*` commands

---

## 🎯 Recommended Testing Workflow

### Phase 1: Automated Quick Check (5 min)
```javascript
// Paste BROWSER_TEST_SCRIPT.js in console
// Review the automated test results
// Note any failures
```

### Phase 2: Production Bonuses (15 min)
Follow **MANUAL_TESTING_GUIDE.md → Scenario 1**
- Test Agriculture I/II/III bonuses
- Verify cumulative stacking
- Check console logs for bonus application

### Phase 3: Building Unlocks (10 min)
Follow **MANUAL_TESTING_GUIDE.md → Scenario 2**
- Test Bakery unlock (Grain Processing)
- Test Sawmill unlock (Advanced Woodworking)
- Verify BuildMenu filtering

### Phase 4: Feature Flags (15 min)
Follow **MANUAL_TESTING_GUIDE.md → Scenario 3**
- Test storage system activation
- Verify capacity enforcement
- Test production stops at capacity

### Phase 5: Persistence (10 min)
Follow **MANUAL_TESTING_GUIDE.md → Scenario 4**
- Test save/load with active research
- Test completed research persistence
- Verify localStorage integrity

### Phase 6: UI/UX (10 min)
Follow **MANUAL_TESTING_GUIDE.md → Scenario 5**
- Test toast notifications
- Verify celebration animations
- Check progress bar smoothness

### Phase 7: Edge Cases (10 min)
Follow **MANUAL_TESTING_GUIDE.md → Scenario 6**
- Test insufficient resources error
- Test multiple research attempts
- Test all-research-complete state

---

## 🔥 Quick Test Commands

### Essential Test Helpers
```javascript
// Complete all research instantly
testHelpers.completeAll()

// Add unlimited resources
testHelpers.addResources(10000)

// Show active production bonuses
testHelpers.showBonuses()

// Test storage system
testHelpers.testStorage()

// Check what buildings are available
testHelpers.showAvailableBuildings()

// Check unlocked features
testHelpers.showFeatures()

// Verify save/load system
testHelpers.testSave()

// Start fresh game
testHelpers.scenario.freshStart()
```

### Testing Specific Research
```javascript
// Complete one technology
testHelpers.complete('agriculture_i')

// Start a research
testHelpers.start('agriculture_i')

// Cancel current research
testHelpers.cancel()

// Reset all research (fresh state)
testHelpers.reset()
```

### Testing Production Bonuses
```javascript
// Step-by-step bonus testing
testHelpers.complete('agriculture_i')   // +10% wheat
testHelpers.showBonuses()               // Should show +10%

testHelpers.complete('agriculture_ii')  // +15% wheat
testHelpers.showBonuses()               // Should show +25%

testHelpers.complete('agriculture_iii') // +20% wheat
testHelpers.showBonuses()               // Should show +45%
```

### Testing Building Unlocks
```javascript
// Before Grain Processing
testHelpers.showAvailableBuildings()   // Bakery should NOT be here

// Complete research
testHelpers.complete('grain_processing')

// After Grain Processing
testHelpers.showAvailableBuildings()   // Bakery should now appear
```

### Testing Storage System
```javascript
// Before storage research
testHelpers.testStorage()  // Shows: Feature active: false

// Complete research
testHelpers.complete('organized_storage')

// After storage research
testHelpers.testStorage()  // Shows: Feature active: true + capacity limits

// Try to overflow storage
testHelpers.addResources(10000)
testHelpers.testStorage()  // Verify capacities enforced
```

---

## 📊 Test Report Tracking

After each test:

1. Open `TEST_REPORT.md`
2. Find the relevant test case
3. Update status: ⏳ Pending → ✅ Pass or ❌ Fail
4. Add notes in the "Result" field
5. Document any bugs found in "Issues Found" section

---

## 🐛 If You Find a Bug

1. **Document in TEST_REPORT.md**:
   - Test case that failed
   - Expected vs actual behavior
   - Steps to reproduce
   - Console errors (if any)

2. **Take screenshot** (if visual issue)

3. **Check console** for errors or warnings

4. **Note in CHECKLIST.md** for fixing later

---

## ✅ Testing Complete When

- [ ] All 30 test cases in TEST_REPORT.md executed
- [ ] All production bonuses verified working
- [ ] All building unlocks verified working
- [ ] Storage system verified working
- [ ] Save/load verified working
- [ ] UI notifications verified working
- [ ] No critical bugs found (or all fixed)
- [ ] Performance acceptable (smooth gameplay)

---

## 🎯 Next Steps After Testing

1. **Review test results** in TEST_REPORT.md
2. **Fix critical bugs** (if any found)
3. **Update CHECKLIST.md** to mark Day 5 complete
4. **Prepare for Day 6** (Notification System Polish)

---

## 💡 Pro Tips

### Speed Up Testing
- Use console commands instead of clicking through UI
- Complete all research at once: `testHelpers.completeAll()`
- Max resources instantly: `testHelpers.addResources(10000)`

### Verify Changes
- Always check console logs for bonus application
- Use `testHelpers.showBonuses()` after completing research
- Watch for toast notifications appearing

### Reset If Needed
- Fresh game: `testHelpers.scenario.freshStart()`
- Clear all research: `testHelpers.reset()`
- Clear resources: `testHelpers.clearResources()`

---

## 🔧 Troubleshooting

### Test Helpers Not Working
```javascript
// Reload page, then re-paste DEBUG_HELPERS.js
// Verify stores are accessible:
typeof useResearchStore !== 'undefined'  // Should be true
```

### Can't See Toast Notifications
- Check ToastProvider wraps App in `App.tsx`
- Check useResearchNotifications hook is active
- Look for `<div role="alert">` in DOM inspector

### Bonuses Not Applying
- Check research actually completed: `testHelpers.research.completed`
- Check console logs for bonus calculation
- Verify production buildings have workers assigned

---

**Ready to test!** 🚀

Open http://localhost:5173 and start testing with the tools above!
