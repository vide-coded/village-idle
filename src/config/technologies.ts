import type { TechNode } from '../types/research';

export const TECHNOLOGIES: TechNode[] = [
  // Tier 1 - Starting technologies
  {
    id: 'agriculture_1',
    name: 'Agriculture de Base',
    description: 'Améliore la production de blé de 10%',
    cost: [
      { resource: 'wheat', amount: 100 },
      { resource: 'wood', amount: 50 }
    ],
    duration: 30, // 30 seconds for testing
    prerequisites: [],
    effects: [
      { type: 'production_bonus', resource: 'wheat', value: 0.1 }
    ],
    tier: 1
  },
  {
    id: 'forestry_1',
    name: 'Exploitation Forestière',
    description: 'Améliore la production de bois de 15%',
    cost: [
      { resource: 'wood', amount: 100 }
    ],
    duration: 30,
    prerequisites: [],
    effects: [
      { type: 'production_bonus', resource: 'wood', value: 0.15 }
    ],
    tier: 1
  },
  {
    id: 'mining_1',
    name: 'Extraction Minière',
    description: 'Améliore la production de pierre de 15%',
    cost: [
      { resource: 'stone', amount: 100 }
    ],
    duration: 30,
    prerequisites: [],
    effects: [
      { type: 'production_bonus', resource: 'stone', value: 0.15 }
    ],
    tier: 1
  },

  // Tier 2 - Advanced technologies
  {
    id: 'agriculture_2',
    name: 'Agriculture Avancée',
    description: 'Améliore encore la production de blé de 20%',
    cost: [
      { resource: 'wheat', amount: 200 },
      { resource: 'wood', amount: 100 },
      { resource: 'stone', amount: 80 }
    ],
    duration: 120,
    prerequisites: ['agriculture_1'],
    effects: [
      { type: 'production_bonus', resource: 'wheat', value: 0.2 }
    ],
    tier: 2
  },
  {
    id: 'masonry',
    name: 'Maçonnerie',
    description: 'Améliore la production de pierre et débloque le logement moyen',
    cost: [
      { resource: 'stone', amount: 150 },
      { resource: 'wood', amount: 80 }
    ],
    duration: 120,
    prerequisites: ['mining_1'],
    effects: [
      { type: 'production_bonus', resource: 'stone', value: 0.1 },
      { type: 'unlock_building', buildingId: 'house_medium' }
    ],
    tier: 2
  },
  {
    id: 'milling_tech',
    name: 'Techniques de Meunerie',
    description: 'Débloque la boulangerie',
    cost: [
      { resource: 'wheat', amount: 150 },
      { resource: 'stone', amount: 100 }
    ],
    duration: 90,
    prerequisites: ['agriculture_1'],
    effects: [
      { type: 'unlock_building', buildingId: 'bakery' }
    ],
    tier: 2
  },
  {
    id: 'woodworking',
    name: 'Travail du Bois',
    description: 'Débloque la scierie',
    cost: [
      { resource: 'wood', amount: 150 },
      { resource: 'stone', amount: 100 }
    ],
    duration: 90,
    prerequisites: ['forestry_1'],
    effects: [
      { type: 'unlock_building', buildingId: 'sawmill' }
    ],
    tier: 2
  },

  // Tier 3 - Expert technologies
  {
    id: 'advanced_bread_making',
    name: 'Boulangerie Avancée',
    description: 'Améliore la production de pain de 20%',
    cost: [
      { resource: 'wheat', amount: 300 },
      { resource: 'bread', amount: 100 },
      { resource: 'wood', amount: 150 }
    ],
    duration: 180,
    prerequisites: ['milling_tech', 'agriculture_2'],
    effects: [
      { type: 'production_bonus', resource: 'bread', value: 0.2 }
    ],
    tier: 3
  },
  
  // Storage and feature unlocking technologies
  {
    id: 'storage',
    name: 'Système de Stockage',
    description: 'Débloque le système de gestion des capacités de stockage',
    cost: [
      { resource: 'wood', amount: 100 },
      { resource: 'stone', amount: 50 }
    ],
    duration: 60,
    prerequisites: [],
    effects: [
      { type: 'unlock_feature', feature: 'storage_system' },
      { type: 'unlock_feature', feature: 'resource_storage' }
    ],
    tier: 1
  },
  {
    id: 'construction_techniques',
    name: 'Techniques de Construction',
    description: 'Améliore l\'efficacité des bâtiments',
    cost: [
      { resource: 'wood', amount: 150 },
      { resource: 'stone', amount: 100 }
    ],
    duration: 90,
    prerequisites: ['agriculture_1'],
    effects: [
      { type: 'unlock_feature', feature: 'building_efficiency' },
      { type: 'reduce_construction_time', value: 0.15 }
    ],
    tier: 2
  },
  {
    id: 'advanced_tools',
    name: 'Outils Avancés',
    description: 'Débloque les mécaniques de production avancées',
    cost: [
      { resource: 'wood', amount: 200 },
      { resource: 'stone', amount: 150 },
      { resource: 'iron', amount: 50 }
    ],
    duration: 120,
    prerequisites: ['construction_techniques'],
    effects: [
      { type: 'unlock_feature', feature: 'advanced_production' },
      { type: 'production_bonus', resource: 'wood', value: 0.20 },
      { type: 'production_bonus', resource: 'stone', value: 0.20 }
    ],
    tier: 3
  },
  {
    id: 'organization',
    name: 'Organisation',
    description: 'Débloque les fonctionnalités d\'automatisation',
    cost: [
      { resource: 'wheat', amount: 100 },
      { resource: 'wood', amount: 100 },
      { resource: 'stone', amount: 100 },
      { resource: 'gold', amount: 100 }
    ],
    duration: 180,
    prerequisites: ['advanced_tools'],
    effects: [
      { type: 'unlock_feature', feature: 'automation' }
    ],
    tier: 3
  }
];

export function getTechnologyById(id: string): TechNode | undefined {
  return TECHNOLOGIES.find(tech => tech.id === id);
}
