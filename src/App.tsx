import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { TechTree } from './components/research/TechTree';
import { ToastProvider } from './components/ui/Toast';
import { VillagerList } from './components/villager/VillagerList';
import { BuildPage } from './components/building/BuildPage';
import { DebugPanel } from './components/ui/DebugPanel';
import { useResearchNotifications } from './hooks/useResearchNotifications';

// Placeholder components for routes
const GameView = () => null; // Empty component - canvas is in Layout
const SettingsView = () => <div className="p-4 text-white"><h1>Settings</h1></div>;

// Component that uses the research notification hook
const AppContent = () => {
  useResearchNotifications(); // Listen for research completion events
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<GameView />} />
          <Route path="tech" element={<TechTree />} />
          <Route path="villagers" element={<VillagerList />} />
          <Route path="build" element={<BuildPage />} />
          <Route path="settings" element={<SettingsView />} />
        </Route>
      </Routes>
      <DebugPanel />
    </BrowserRouter>
  );
};

function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}

export default App;
