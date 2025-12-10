# Feature 002 : Grid System

## 📋 Vue d'Ensemble
Le système de grille est le cœur spatial du jeu. Il gère l'affichage du terrain, le positionnement des entités (bâtiments, routes) et la logique d'expansion du village. C'est une grille 2D isométrique ou top-down (selon DA) divisée en "Chunks" de 16x16 tuiles.

## 🎯 Objectifs Métier
- [ ] Afficher une grille performante capable de supporter des centaines d'entités.
- [ ] Permettre l'expansion du territoire par déblocage de zones adjacentes.
- [ ] Gérer les coordonnées et les états de chaque tuile.

## 🔗 Dépendances
**Prérequis** :
- Feature #001 (Core Architecture) pour le rendu PixiJS.

**Impacte** :
- Feature #003 (Building System) dépend de la grille pour le placement.
- Feature #005 (Villager Core) dépend de la grille pour le pathfinding.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface GridState {
  chunks: Record<string, ChunkData>; // Key: "x,y" (ex: "0,0")
  unlockedChunks: string[]; // Liste des IDs de chunks débloqués
}

interface ChunkData {
  id: string; // "x,y" coordonnées du chunk
  x: number; // Coordonnée X globale du chunk
  y: number; // Coordonnée Y globale du chunk
  tiles: TileData[][]; // 16x16 array
}

interface TileData {
  type: 'empty' | 'road' | 'building' | 'obstacle';
  buildingId?: string; // Si type === 'building'
  roadType?: 'dirt' | 'paved' | 'fast' | 'magic'; // Si type === 'road'
  variant?: number; // Pour variation visuelle (herbe 1, herbe 2...)
}
```

### Règles Métier
1.  **RG-001 : Taille Chunk** : Un chunk fait strictement 16x16 tuiles.
2.  **RG-002 : Coût Expansion** : Le coût de déblocage d'un chunk suit une courbe exponentielle : `Coût = Base * 1.5^(N-1)` où N est le nombre de chunks déjà possédés.
3.  **RG-003 : Adjacence** : On ne peut débloquer qu'un chunk adjacent (Haut, Bas, Gauche, Droite) à un chunk déjà possédé. Les diagonales sont possibles si 2 adjacents sont débloqués (règle optionnelle, rester sur orthogonal pour MVP).

### Logique de Coordonnées
- **Global World Coordinates** : (x, y) où 1 unité = 1 tuile.
- **Chunk Coordinates** : (cx, cy) où `cx = floor(x / 16)`.
- **Local Chunk Coordinates** : (lx, ly) où `lx = x % 16`.

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN un joueur avec le chunk initial (0,0)
WHEN il clique sur une zone adjacente verrouillée (0,1)
THEN une popup affiche le coût de déblocage

GIVEN un joueur ayant les ressources suffisantes
WHEN il valide le déblocage du chunk
THEN la zone devient accessible pour la construction
AND les ressources sont déduites

GIVEN la vue du village
WHEN je scroll ou zoom
THEN le rendu reste fluide (60 FPS) même avec 4 chunks affichés
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Limite de la map ?
    - → Théoriquement infinie, mais limiter techniquement à +/- 100 chunks pour éviter overflow coordonnées.
- **Scénario 2** : Tuile à cheval sur 2 chunks ?
    - → Impossible par design, les bâtiments font 1x1 pour le MVP. Si bâtiments > 1x1 futurs, l'origine définit le chunk parent.

## 🎨 Maquettes/UI
- **Vue Grille** : Affichage clair des limites de chunks (légère bordure ou variation de sol).
- **Brouillard de guerre** : Les chunks non débloqués sont grisés ou couverts de nuages.
- **UI Expansion** : Bouton "+" flottant au centre des chunks débloquables adjacents.

## 📊 Indicateurs de Performance
- **Draw Calls** : Utiliser PixiJS `ParticleContainer` ou `Tilemap` pour réduire les draw calls des tuiles de sol.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Data Structure (2h)
- [ ] Implémenter les interfaces Grid/Chunk/Tile
- [ ] Créer les fonctions utilitaires de conversion de coordonnées

### Étape 2 : Rendering (4h)
- [ ] Créer le composant PixiJS pour afficher un Chunk
- [ ] Implémenter le système de Camera (Zoom/Pan)
- [ ] Gérer l'affichage conditionnel (Culling) des chunks hors écran

### Étape 3 : Interaction (3h)
- [ ] Gérer le clic sur une tuile (sélection)
- [ ] Implémenter la logique d'expansion (UI + Validation coût)

**Effort Total Estimé** : 9 heures
