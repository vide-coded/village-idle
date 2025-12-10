export type FeatureId = 
  | 'storage_system'
  | 'resource_storage'
  | 'building_efficiency'
  | 'advanced_production'
  | 'resource_trading'
  | 'automation';

export interface FeatureDefinition {
  id: FeatureId;
  name: string;
  description: string;
  requiredTech: string;
  category: 'production' | 'storage' | 'trading' | 'automation';
}

export const FEATURES: Record<FeatureId, FeatureDefinition> = {
  storage_system: {
    id: 'storage_system',
    name: 'Storage System',
    description: 'Enables resource storage capacity management',
    requiredTech: 'storage',
    category: 'storage'
  },
  resource_storage: {
    id: 'resource_storage',
    name: 'Resource Storage',
    description: 'Track and limit resource storage',
    requiredTech: 'storage',
    category: 'storage'
  },
  building_efficiency: {
    id: 'building_efficiency',
    name: 'Building Efficiency',
    description: 'Buildings gain efficiency bonuses',
    requiredTech: 'construction_techniques',
    category: 'production'
  },
  advanced_production: {
    id: 'advanced_production',
    name: 'Advanced Production',
    description: 'Unlock advanced production mechanics',
    requiredTech: 'advanced_tools',
    category: 'production'
  },
  resource_trading: {
    id: 'resource_trading',
    name: 'Resource Trading',
    description: 'Enable resource trading system',
    requiredTech: 'trade',
    category: 'trading'
  },
  automation: {
    id: 'automation',
    name: 'Automation',
    description: 'Auto-assign villagers to production',
    requiredTech: 'organization',
    category: 'automation'
  }
};
