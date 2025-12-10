import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { Settings, X, RotateCcw } from 'lucide-react';

export function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const settings = useGameStore((state) => state.settings);
  const updateSettings = useGameStore((state) => state.updateSettings);
  const toggleSetting = useGameStore((state) => state.toggleSetting);
  const toggleDebugSetting = useGameStore((state) => state.toggleDebugSetting);
  const resetSettings = useGameStore((state) => state.resetSettings);
  
  if (!isOpen) {
    return (
      <button 
        className="fixed bottom-4 right-4 p-3 bg-gray-800 hover:bg-gray-700 rounded-full shadow-lg z-50 transition-colors"
        onClick={() => setIsOpen(true)}
        title="Settings"
      >
        <Settings size={24} className="text-white" />
      </button>
    );
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-gray-700">
        <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800">
          <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
            <Settings size={24} />
            Game Settings
          </h2>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-700 rounded transition-colors"
          >
            <X size={24} className="text-gray-400" />
          </button>
        </div>
        
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Audio Settings */}
          <section className="space-y-4">
            <h3 className="text-lg font-heading font-semibold text-white border-b border-gray-700 pb-2">
              🔊 Audio
            </h3>
            
            <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
              <input 
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={() => toggleSetting('soundEnabled')}
                className="w-5 h-5 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <span>Sound Effects</span>
            </label>
            
            <div className="space-y-2">
              <label className="block text-sm text-gray-400">
                Sound Volume: {settings.soundVolume}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.soundVolume}
                onChange={(e) => updateSettings({ soundVolume: Number(e.target.value) })}
                disabled={!settings.soundEnabled}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
            
            <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
              <input 
                type="checkbox"
                checked={settings.musicEnabled}
                onChange={() => toggleSetting('musicEnabled')}
                className="w-5 h-5 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <span>Background Music</span>
            </label>
            
            <div className="space-y-2">
              <label className="block text-sm text-gray-400">
                Music Volume: {settings.musicVolume}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.musicVolume}
                onChange={(e) => updateSettings({ musicVolume: Number(e.target.value) })}
                disabled={!settings.musicEnabled}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
          </section>
          
          {/* Notification Settings */}
          <section className="space-y-4">
            <h3 className="text-lg font-heading font-semibold text-white border-b border-gray-700 pb-2">
              🔔 Notifications
            </h3>
            
            <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
              <input 
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={() => toggleSetting('notificationsEnabled')}
                className="w-5 h-5 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <span>Enable Notifications</span>
            </label>
            
            <div className="pl-8 space-y-3 opacity-100">
              <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox"
                  checked={settings.showResearchNotifications}
                  onChange={() => toggleSetting('showResearchNotifications')}
                  disabled={!settings.notificationsEnabled}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
                <span className={!settings.notificationsEnabled ? 'opacity-50' : ''}>Research Complete</span>
              </label>
              
              <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox"
                  checked={settings.showVillagerNotifications}
                  onChange={() => toggleSetting('showVillagerNotifications')}
                  disabled={!settings.notificationsEnabled}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
                <span className={!settings.notificationsEnabled ? 'opacity-50' : ''}>Villager Events</span>
              </label>
              
              <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox"
                  checked={settings.showProductionNotifications}
                  onChange={() => toggleSetting('showProductionNotifications')}
                  disabled={!settings.notificationsEnabled}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
                <span className={!settings.notificationsEnabled ? 'opacity-50' : ''}>Production Notifications (can be spammy)</span>
              </label>
            </div>
          </section>
          
          {/* Gameplay Settings */}
          <section className="space-y-4">
            <h3 className="text-lg font-heading font-semibold text-white border-b border-gray-700 pb-2">
              🎮 Gameplay
            </h3>
            
            <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
              <input 
                type="checkbox"
                checked={settings.autoAssignVillagers}
                onChange={() => toggleSetting('autoAssignVillagers')}
                className="w-5 h-5 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <span>Auto-Assign Villagers to Jobs</span>
            </label>
            
            <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
              <input 
                type="checkbox"
                checked={settings.confirmBuildingDemolition}
                onChange={() => toggleSetting('confirmBuildingDemolition')}
                className="w-5 h-5 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <span>Confirm Building Demolition</span>
            </label>
          </section>
          
          {/* Display Settings */}
          <section className="space-y-4">
            <h3 className="text-lg font-heading font-semibold text-white border-b border-gray-700 pb-2">
              🎨 Display
            </h3>
            
            <div className="space-y-2">
              <label className="block text-sm text-gray-400">Language</label>
              <select
                value={settings.language}
                onChange={(e) => updateSettings({ language: e.target.value as 'en' | 'fr' })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm text-gray-400">Theme</label>
              <select
                value={settings.theme}
                onChange={(e) => updateSettings({ theme: e.target.value as 'light' | 'dark' | 'auto' })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto (System)</option>
              </select>
            </div>
            
            <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
              <input 
                type="checkbox"
                checked={settings.showFPS}
                onChange={() => toggleSetting('showFPS')}
                className="w-5 h-5 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <span>Show FPS Counter</span>
            </label>
          </section>
          
          {/* Debug Settings */}
          <section className="space-y-4">
            <h3 className="text-lg font-heading font-semibold text-yellow-500 border-b border-gray-700 pb-2">
              ⚠️ Debug Mode (Cheats)
            </h3>
            
            <div className="space-y-3 pl-4 border-l-2 border-yellow-600">
              <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox"
                  checked={settings.debug.godMode}
                  onChange={() => toggleDebugSetting('godMode')}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-yellow-500 focus:ring-2 focus:ring-yellow-500"
                />
                <span>God Mode (Unlimited Resources)</span>
              </label>
              
              <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox"
                  checked={settings.debug.fastProduction}
                  onChange={() => toggleDebugSetting('fastProduction')}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-yellow-500 focus:ring-2 focus:ring-yellow-500"
                />
                <span>Fast Production (10x speed)</span>
              </label>
              
              <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox"
                  checked={settings.debug.unlockAllBuildings}
                  onChange={() => toggleDebugSetting('unlockAllBuildings')}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-yellow-500 focus:ring-2 focus:ring-yellow-500"
                />
                <span>Unlock All Buildings</span>
              </label>
              
              <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox"
                  checked={settings.debug.disableResourceConsumption}
                  onChange={() => toggleDebugSetting('disableResourceConsumption')}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-yellow-500 focus:ring-2 focus:ring-yellow-500"
                />
                <span>Disable Resource Consumption</span>
              </label>
              
              <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox"
                  checked={settings.debug.disableScheduleChecks}
                  onChange={() => toggleDebugSetting('disableScheduleChecks')}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-yellow-500 focus:ring-2 focus:ring-yellow-500"
                />
                <span>Disable Schedule Checks</span>
              </label>
            </div>
          </section>
          
          {/* Reset Button */}
          <div className="pt-4 border-t border-gray-700">
            <button 
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
              onClick={() => {
                if (window.confirm('Reset all settings to default? This cannot be undone.')) {
                  resetSettings();
                }
              }}
            >
              <RotateCcw size={16} />
              Reset All Settings to Default
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
