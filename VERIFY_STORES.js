// ========================================
// QUICK VERIFICATION SCRIPT
// ========================================
// Paste this in browser console to verify store access is working
// This should complete successfully without any errors

console.log('');
console.log('🔍 VERIFYING STORE ACCESS...');
console.log('=======================================');

// Test 1: Check if stores exist on window
console.log('\n📋 Test 1: Stores exposed to window?');
const stores = [
  'useResearchStore',
  'useResourceStore',
  'useBuildingStore',
  'useVillagerStore',
  'useGameStore',
  'useGridStore'
];

let allStoresFound = true;
stores.forEach(storeName => {
  const exists = typeof window[storeName] !== 'undefined';
  if (exists) {
    console.log(`   ✅ window.${storeName} - FOUND`);
  } else {
    console.log(`   ❌ window.${storeName} - NOT FOUND`);
    allStoresFound = false;
  }
});

if (!allStoresFound) {
  console.log('\n❌ FAILURE: Some stores not accessible');
  console.log('   Make sure you are running in DEV mode');
  console.log('   Try hard refresh: Ctrl+Shift+R');
  throw new Error('Stores not accessible');
}

console.log('\n✅ All stores found on window object!');

// Test 2: Check if stores have correct structure
console.log('\n📋 Test 2: Stores have correct structure?');
const methods = ['getState', 'setState', 'subscribe'];

let allMethodsFound = true;
stores.forEach(storeName => {
  const store = window[storeName];
  methods.forEach(method => {
    const hasMethod = typeof store[method] === 'function';
    if (!hasMethod) {
      console.log(`   ❌ ${storeName}.${method}() - NOT FOUND`);
      allMethodsFound = false;
    }
  });
});

if (allMethodsFound) {
  console.log('   ✅ All stores have getState(), setState(), subscribe()');
} else {
  console.log('   ❌ Some stores missing required methods');
  throw new Error('Store structure invalid');
}

// Test 3: Can we call getState()?
console.log('\n📋 Test 3: Can call getState()?');
try {
  const researchState = window.useResearchStore.getState();
  const resourceState = window.useResourceStore.getState();
  const buildingState = window.useBuildingStore.getState();
  const villagerState = window.useVillagerStore.getState();
  
  console.log('   ✅ useResearchStore.getState() - SUCCESS');
  console.log('   ✅ useResourceStore.getState() - SUCCESS');
  console.log('   ✅ useBuildingStore.getState() - SUCCESS');
  console.log('   ✅ useVillagerStore.getState() - SUCCESS');
} catch (error) {
  console.log('   ❌ getState() calls failed:', error.message);
  throw error;
}

// Test 4: Do stores have expected data?
console.log('\n📋 Test 4: Stores contain expected data?');
const research = window.useResearchStore.getState();
const resources = window.useResourceStore.getState();
const buildings = window.useBuildingStore.getState();
const villagers = window.useVillagerStore.getState();

const checks = [
  { condition: Array.isArray(research.completed), name: 'research.completed is array' },
  { condition: typeof research.getTechBonuses === 'function', name: 'research.getTechBonuses() exists' },
  { condition: typeof resources.inventory === 'object', name: 'resources.inventory is object' },
  { condition: typeof resources.addResource === 'function', name: 'resources.addResource() exists' },
  { condition: Array.isArray(buildings.buildings), name: 'buildings.buildings is array' },
  { condition: Array.isArray(villagers.villagers), name: 'villagers.villagers is array' }
];

let allChecksPass = true;
checks.forEach(check => {
  if (check.condition) {
    console.log(`   ✅ ${check.name}`);
  } else {
    console.log(`   ❌ ${check.name}`);
    allChecksPass = false;
  }
});

if (!allChecksPass) {
  throw new Error('Store data structure invalid');
}

// Test 5: Can we modify state?
console.log('\n📋 Test 5: Can modify state?');
try {
  // Save current state
  const initialWheat = resources.inventory.wheat;
  
  // Try to add wheat
  resources.addResource('wheat', 100);
  
  // Check if it changed
  const newWheat = window.useResourceStore.getState().inventory.wheat;
  
  if (newWheat === initialWheat + 100) {
    console.log(`   ✅ Successfully added 100 wheat (${initialWheat} → ${newWheat})`);
    
    // Restore original value
    window.useResourceStore.getState().addResource('wheat', -100);
  } else {
    console.log(`   ❌ Wheat didn't change as expected (${initialWheat} → ${newWheat})`);
    throw new Error('State modification failed');
  }
} catch (error) {
  console.log('   ❌ State modification failed:', error.message);
  throw error;
}

// All tests passed!
console.log('\n');
console.log('=======================================');
console.log('✅ ALL VERIFICATION TESTS PASSED!');
console.log('=======================================');
console.log('\n🎉 Store access is working correctly!');
console.log('\n📋 Next Steps:');
console.log('   1. Paste DEBUG_HELPERS.js for enhanced testing');
console.log('   2. Paste BROWSER_TEST_SCRIPT.js for full test suite');
console.log('   3. Follow MANUAL_TESTING_GUIDE.md for detailed testing');
console.log('\n💡 Quick Example:');
console.log('   window.useResearchStore.getState().completeResearch("agriculture_i")');
console.log('   window.useResearchStore.getState().getTechBonuses()');
console.log('');
