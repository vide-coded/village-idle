import { useState, useEffect } from 'react';
import { useGameStore } from '../../store/gameStore';

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const settings = useGameStore(state => state.settings.debug);
  const toggleSetting = useGameStore(state => state.toggleDebugSetting);
  
  // Keyboard shortcut: Ctrl+Shift+D
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);
  
  // Only show in development
  if (import.meta.env.PROD) return null;
  
  if (!isOpen) {
    return (
      <button 
        className="fixed bottom-4 right-4 bg-red-500 text-white px-3 py-1 rounded text-sm shadow-lg hover:bg-red-600 z-50"
        onClick={() => setIsOpen(true)}
      >
        🐛 Debug
      </button>
    );
  }
  
  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-4 rounded-lg shadow-xl z-50 min-w-[280px]">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-lg">🐛 Debug Settings</h3>
        <button 
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-white text-xl leading-none"
        >
          ✖️
        </button>
      </div>
      
      <div className="space-y-2">
        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-1 rounded">
          <input 
            type="checkbox" 
            checked={settings.disableScheduleChecks}
            onChange={() => toggleSetting('disableScheduleChecks')}
            className="cursor-pointer"
          />
          <span className="text-sm">Disable Schedule Checks</span>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-1 rounded">
          <input 
            type="checkbox" 
            checked={settings.disableResourceConsumption}
            onChange={() => toggleSetting('disableResourceConsumption')}
            className="cursor-pointer"
          />
          <span className="text-sm">Disable Resource Consumption</span>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-1 rounded">
          <input 
            type="checkbox" 
            checked={settings.unlockAllBuildings}
            onChange={() => toggleSetting('unlockAllBuildings')}
            className="cursor-pointer"
          />
          <span className="text-sm">Unlock All Buildings</span>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-1 rounded">
          <input 
            type="checkbox" 
            checked={settings.fastProduction}
            onChange={() => toggleSetting('fastProduction')}
            className="cursor-pointer"
          />
          <span className="text-sm">Fast Production (10x)</span>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-1 rounded">
          <input 
            type="checkbox" 
            checked={settings.godMode}
            onChange={() => toggleSetting('godMode')}
            className="cursor-pointer"
          />
          <span className="text-sm">God Mode (Infinite Resources)</span>
        </label>
      </div>
      
      <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-700">
        Hotkey: <kbd className="bg-gray-700 px-1 rounded">Ctrl+Shift+D</kbd>
      </p>
    </div>
  );
}
