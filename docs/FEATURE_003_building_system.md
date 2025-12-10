# Feature 003 : Building System

## 📋 Vue d'Ensemble
Le système de construction permet aux joueurs de placer, améliorer et gérer différents types de bâtiments sur la grille. C'est le moteur principal de la progression économique.

## 🎯 Objectifs Métier
- [ ] Permettre la construction de bâtiments de production, stockage, et habitation.
- [ ] Gérer les coûts de construction et d'amélioration.
- [ ] Gérer les états des bâtiments (actif, en construction, plein, détérioré).

## 🔗 Dépendances
**Prérequis** :
- Feature #002 (Grid System) pour le placement.
- Feature #004 (Resource System) pour les coûts.

**Impacte** :
- Feature #007 (Job Assignment) : Les bâtiments nécessitent des travailleurs.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface Building {
  id: string; // UUID
  type: BuildingType;
  level: number;
  position: { x: number; y: number }; // Global coordinates
  chunkId: string;
  storage?: {
    resource: ResourceType;
    current: number;
    capacity: number;
  };
  status: 'building' | 'active' | 'paused';
  constructedAt: number;
}

type BuildingType = 
  | 'wheat_farm' | 'forest' | 'stone_mine' | 'well' // Production
  | 'bakery' | 'sawmill' // Transformation
  | 'warehouse' | 'silo' // Storage
  | 'house_small' | 'house_medium' // Residential
  | 'plaza'; // Social

interface BuildingDefinition {
  id: BuildingType;
  name: string;
  category: 'production' | 'transformation' | 'storage' | 'residential' | 'social';
  width: number; // 1 pour MVP
  height: number; // 1 pour MVP
  levels: {
    [level: number]: {
      cost: ResourceAmount[];
      productionRate?: number; // par heure
      storageCapacity?: number;
      residentCapacity?: number;
      buildTime: number; // secondes
    }
  }
}
```

### Règles Métier
1.  **RG-001 : Placement Valide** : Un bâtiment ne peut être placé que sur une tuile `empty` appartenant à un chunk débloqué.
2.  **RG-002 : Coûts** : La construction déduit immédiatement les ressources. Si ressources insuffisantes, action bloquée.
3.  **RG-003 : Remboursement** : La destruction d'un bâtiment rend 50% des ressources investies (niveau actuel uniquement).
4.  **RG-004 : Upgrade** : L'amélioration est instantanée (ou temps court) mais requiert que le bâtiment ne soit pas en cours d'utilisation critique (optionnel : simplifier pour MVP = instantané).

### Endpoints API (Cloud Functions - Optionnel pour MVP, logique client-side sécurisée suffisant au début)
| Méthode | Route | Description | Payload |
|---------|-------|-------------|---------|
| POST | `/api/buildings/build` | Construire | `{ type, x, y }` |
| POST | `/api/buildings/upgrade` | Améliorer | `{ buildingId }` |
| DELETE | `/api/buildings/:id` | Détruire | - |

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN un joueur avec 10 Bois
WHEN il sélectionne "Champ de Blé" (Coût: 10 Bois) et clique sur une case vide
THEN le bâtiment apparaît sur la grille
AND le stock de Bois passe à 0

GIVEN un bâtiment placé
WHEN je clique dessus
THEN un menu contextuel s'ouvre (Infos, Upgrade, Move, Delete)

GIVEN un bâtiment niveau 1
WHEN je clique sur "Upgrade" avec assez de ressources
THEN le bâtiment passe niveau 2
AND ses stats (production/capacité) augmentent
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Construction concurrente sur la même case ?
    - → Géré par validation serveur ou lock optimiste.
- **Scénario 2** : Plus de place de stockage lors de la destruction ?
    - → Les ressources remboursées excédentaires sont perdues (avec warning).

## 🎨 Maquettes/UI
- **Menu Construction** : Barre inférieure ou latérale avec onglets (Prod, Stock, Habitation).
- **Mode Placement** : La souris traîne un "fantôme" du bâtiment. Case verte si valide, rouge si invalide.
- **Menu Contextuel** : Bulle flottante au-dessus du bâtiment sélectionné.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Definitions (2h)
- [ ] Créer le fichier de configuration statique `buildings.ts` avec toutes les stats (coûts, niveaux).

### Étape 2 : Logic (3h)
- [ ] Implémenter les actions `build`, `upgrade`, `destroy` dans le store Zustand.
- [ ] Ajouter les vérifications de ressources et de collision.

### Étape 3 : UI Integration (3h)
- [ ] Créer le composant UI `BuildMenu`.
- [ ] Créer le mode "Drag & Drop" ou "Click to Place" sur la grille PixiJS.

**Effort Total Estimé** : 8 heures
