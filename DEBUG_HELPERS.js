// ========================================
// PHASE 3 - DEBUG HELPER FUNCTIONS
// ========================================
// Paste this in browser console for quick testing helpers

// First, we need to expose the stores to window if not already done
(function() {
  // Check if stores are already exposed
  if (!window.useResearchStore) {
    console.log('⚠️  Stores not globally exposed. Attempting to access from React...');
    
    // Try to find stores from React app
    // In development, we can access them through the __REACT_DEVTOOLS_GLOBAL_HOOK__
    const root = document.getElementById('root');
    if (root && root._reactRootContainer) {
      console.log('✅ React root found, attempting to extract stores...');
    }
    
    // For now, provide instructions
    console.log('');
    console.log('📋 MANUAL SETUP REQUIRED:');
    console.log('   Add this to src/main.tsx temporarily for testing:');
    console.log('');
    console.log('   import { useResearchStore } from "./store/researchStore"');
    console.log('   import { useResourceStore } from "./store/resourceStore"');
    console.log('   import { useBuildingStore } from "./store/buildingStore"');
    console.log('   import { useVillagerStore } from "./store/villagerStore"');
    console.log('   ');
    console.log('   // Expose stores for testing (DEV ONLY)');
    console.log('   if (import.meta.env.DEV) {');
    console.log('     window.useResearchStore = useResearchStore;');
    console.log('     window.useResourceStore = useResourceStore;');
    console.log('     window.useBuildingStore = useBuildingStore;');
    console.log('     window.useVillagerStore = useVillagerStore;');
    console.log('   }');
    console.log('');
    console.log('   Then reload the page and run this script again.');
    console.log('');
    
    throw new Error('Stores not accessible. See instructions above to expose them.');
  }
})();

window.testHelpers = {
  // Quick store access
  get research() { return window.useResearchStore.getState(); },
  get resources() { return window.useResourceStore.getState(); },
  get buildings() { return window.useBuildingStore.getState(); },
  get villagers() { return window.useVillagerStore.getState(); },
  
  // Quick research actions
  completeAll() {
    const techs = ['agriculture_i', 'agriculture_ii', 'agriculture_iii', 
                   'forestry_i', 'mining_i', 'grain_processing', 
                   'advanced_woodworking', 'organized_storage',
                   'efficient_harvesting', 'crop_rotation', 'forestry_ii',
                   'mining_ii'];
    techs.forEach(id => {
      try {
        window.useResearchStore.getState().completeResearch(id);
      } catch (e) {
        console.log(`⚠️  Skipped ${id}: ${e.message}`);
      }
    });
    console.log('✅ All available research completed');
  },
  
  complete(techId) {
    window.useResearchStore.getState().completeResearch(techId);
    console.log(`✅ Completed: ${techId}`);
  },
  
  start(techId) {
    window.useResearchStore.getState().startResearch(techId);
    console.log(`▶️  Started: ${techId}`);
  },
  
  cancel() {
    window.useResearchStore.getState().cancelResearch();
    console.log('⏹️  Cancelled current research');
  },
  
  reset() {
    window.useResearchStore.getState().reset();
    console.log('🔄 Research state reset');
  },
  
  // Resource helpers
  addResources(amount = 10000) {
    const resources = window.useResourceStore.getState();
    resources.addResource('wheat', amount);
    resources.addResource('wood', amount);
    resources.addResource('stone', amount);
    resources.addResource('water', amount);
    console.log(`💰 Added ${amount} of each resource`);
  },
  
  clearResources() {
    const resources = window.useResourceStore.getState();
    Object.keys(resources.inventory).forEach(key => {
      resources.inventory[key] = 0;
    });
    console.log('🗑️  Cleared all resources');
  },
  
  // Production testing
  showBonuses() {
    const bonuses = window.useResearchStore.getState().getTechBonuses();
    console.log('🔬 Active Production Bonuses:');
    Object.entries(bonuses).forEach(([resource, bonus]) => {
      if (bonus > 0) {
        console.log(`   ${resource}: +${(bonus * 100).toFixed(0)}%`);
      }
    });
  },
  
  testProduction() {
    console.log('🧪 Testing Production System:');
    const buildings = window.useBuildingStore.getState().buildings;
    const productionBuildings = buildings.filter(b => 
      ['wheat_farm', 'forest', 'stone_mine', 'bakery', 'sawmill'].includes(b.type)
    );
    
    console.log(`   Found ${productionBuildings.length} production buildings`);
    
    productionBuildings.forEach(building => {
      const villager = building.assignedVillagerId 
        ? window.useVillagerStore.getState().villagers.find(v => v.id === building.assignedVillagerId)
        : null;
      
      console.log(`\n   ${building.type} (Level ${building.level})`);
      console.log(`   - Worker: ${villager ? villager.name : 'None'}`);
      console.log(`   - Status: ${building.status}`);
    });
  },
  
  // Building unlock testing
  showAvailableBuildings() {
    console.log('🏗️  Available Buildings:');
    const available = window.useBuildingStore.getState().getAvailableBuildings?.() || [];
    available.forEach(building => {
      console.log(`   - ${building.type}`);
    });
    console.log(`   Total: ${available.length} buildings`);
  },
  
  // Feature flag testing
  showFeatures() {
    console.log('🎮 Unlocked Features:');
    const features = window.useResearchStore.getState().getUnlockedFeatures();
    features.forEach(feature => {
      console.log(`   ✅ ${feature}`);
    });
  },
  
  testStorage() {
    console.log('📦 Storage System Test:');
    const hasStorage = window.useResearchStore.getState().hasFeature('storage_system');
    console.log(`   Feature active: ${hasStorage}`);
    
    if (hasStorage) {
      const resources = window.useResourceStore.getState();
      console.log('\n   Capacity Limits:');
      Object.entries(resources.storageCapacity).forEach(([resource, capacity]) => {
        const current = resources.inventory[resource];
        const percent = capacity !== Infinity ? (current / capacity * 100).toFixed(1) : 'N/A';
        console.log(`   - ${resource}: ${current}/${capacity === Infinity ? '∞' : capacity} (${percent}%)`);
      });
    }
  },
  
  // Persistence testing
  testSave() {
    console.log('💾 Testing Save System:');
    const keys = [
      'research-storage',
      'village-idle-resources', 
      'village-idle-buildings',
      'village-idle-villagers'
    ];
    
    keys.forEach(key => {
      const data = localStorage.getItem(key);
      if (data) {
        console.log(`   ✅ ${key}: ${data.length} bytes`);
      } else {
        console.log(`   ❌ ${key}: Missing!`);
      }
    });
  },
  
  clearSave() {
    if (confirm('⚠️  Clear all save data? This cannot be undone!')) {
      localStorage.clear();
      console.log('🗑️  All save data cleared. Reload page to start fresh.');
    }
  },
  
  // Quick test scenarios
  scenario: {
    freshStart() {
      testHelpers.clearSave();
      window.location.reload();
    },
    
    maxResources() {
      testHelpers.addResources(10000);
      console.log('✅ Resources maxed out');
    },
    
    allResearch() {
      testHelpers.completeAll();
      console.log('✅ All research completed');
    },
    
    testBonuses() {
      console.log('🧪 Testing Production Bonuses:');
      testHelpers.complete('agriculture_i');
      testHelpers.showBonuses();
      console.log('   Complete Agriculture II and III to see stacking');
    },
    
    testUnlocks() {
      console.log('🧪 Testing Building Unlocks:');
      console.log('   Before:');
      testHelpers.showAvailableBuildings();
      testHelpers.complete('grain_processing');
      console.log('\n   After Grain Processing:');
      testHelpers.showAvailableBuildings();
    },
    
    testStorage() {
      console.log('🧪 Testing Storage System:');
      testHelpers.complete('organized_storage');
      testHelpers.testStorage();
      testHelpers.addResources(5000);
      console.log('\n   After adding resources:');
      testHelpers.testStorage();
    }
  },
  
  // Help
  help() {
    console.log('🛠️  Test Helper Functions:');
    console.log('\n📊 Research:');
    console.log('   testHelpers.complete("tech_id") - Complete a research');
    console.log('   testHelpers.completeAll() - Complete all research');
    console.log('   testHelpers.start("tech_id") - Start a research');
    console.log('   testHelpers.cancel() - Cancel current research');
    console.log('   testHelpers.reset() - Reset research state');
    console.log('   testHelpers.showBonuses() - Show active bonuses');
    console.log('\n💰 Resources:');
    console.log('   testHelpers.addResources(amount) - Add resources');
    console.log('   testHelpers.clearResources() - Clear all resources');
    console.log('\n🏗️  Buildings:');
    console.log('   testHelpers.showAvailableBuildings() - List unlocked buildings');
    console.log('   testHelpers.testProduction() - Check production buildings');
    console.log('\n🎮 Features:');
    console.log('   testHelpers.showFeatures() - List unlocked features');
    console.log('   testHelpers.testStorage() - Test storage system');
    console.log('\n💾 Persistence:');
    console.log('   testHelpers.testSave() - Check localStorage');
    console.log('   testHelpers.clearSave() - Clear all data');
    console.log('\n🧪 Test Scenarios:');
    console.log('   testHelpers.scenario.freshStart() - Start fresh game');
    console.log('   testHelpers.scenario.maxResources() - Max out resources');
    console.log('   testHelpers.scenario.allResearch() - Complete all research');
    console.log('   testHelpers.scenario.testBonuses() - Test production bonuses');
    console.log('   testHelpers.scenario.testUnlocks() - Test building unlocks');
    console.log('   testHelpers.scenario.testStorage() - Test storage system');
    console.log('\n📖 Store Access:');
    console.log('   testHelpers.research - Research store');
    console.log('   testHelpers.resources - Resource store');
    console.log('   testHelpers.buildings - Building store');
    console.log('   testHelpers.villagers - Villager store');
  }
};

console.log('✅ Test Helpers Loaded!');
console.log('💡 Type testHelpers.help() to see all commands');
console.log('');

// Auto-run help on first load
testHelpers.help();
