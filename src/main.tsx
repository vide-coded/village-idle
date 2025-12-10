import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initializeFirebaseAuth } from './lib/firebase.ts'

// Expose stores to window for testing (DEV ONLY)
if (import.meta.env.DEV) {
  import('./store/researchStore').then(({ useResearchStore }) => {
    (window as any).useResearchStore = useResearchStore;
  });
  import('./store/resourceStore').then(({ useResourceStore }) => {
    (window as any).useResourceStore = useResourceStore;
  });
  import('./store/buildingStore').then(({ useBuildingStore }) => {
    (window as any).useBuildingStore = useBuildingStore;
  });
  import('./store/villagerStore').then(({ useVillagerStore }) => {
    (window as any).useVillagerStore = useVillagerStore;
  });
  import('./store/gameStore').then(({ useGameStore }) => {
    (window as any).useGameStore = useGameStore;
  });
  import('./store/gridStore').then(({ useGridStore }) => {
    (window as any).useGridStore = useGridStore;
  });
  
  console.log('🧪 DEV MODE: Stores exposed to window for testing');
  console.log('   Access via: window.useResearchStore, window.useResourceStore, etc.');
  console.log('   Or paste DEBUG_HELPERS.js for enhanced testing functions');
}

// Initialize Firebase Authentication on app start
initializeFirebaseAuth().then((result) => {
  if (result.success) {
    console.log('✅ Firebase connected - Online mode');
  } else {
    console.warn('⚠️ Firebase unavailable - Offline mode');
  }
});

createRoot(document.getElementById('root')!).render(
  <App />
)
