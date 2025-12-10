# Feature 004 : Resource System

## 📋 Vue d'Ensemble
Ce système gère l'économie du jeu : définition des ressources, stockage, production, consommation et flux. Il est central pour toutes les interactions de coût et de gain.

## 🎯 Objectifs Métier
- [ ] Tracker précisément les quantités de chaque ressource.
- [ ] Gérer les limites de stockage (Capacité).
- [ ] Calculer les taux de production nets (Production - Consommation).

## 🔗 Dépendances
**Prérequis** :
- Feature #001 (Core Architecture).

**Impacte** :
- Feature #003 (Building System) consomme des ressources.
- Feature #007 (Job Assignment) génère des ressources.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
type ResourceType = 
  | 'wood' | 'stone' | 'wheat' | 'water' | 'iron' // Tier 1
  | 'bread' | 'planks' | 'tools' // Tier 2
  | 'gold' | 'gems'; // Rare

interface ResourceState {
  inventory: Record<ResourceType, number>;
  limits: Record<ResourceType, number>; // Capacité max par ressource
  rates: Record<ResourceType, number>; // Production par heure (pour affichage UI)
}

interface ResourceDefinition {
  id: ResourceType;
  name: string;
  tier: 1 | 2 | 3;
  baseLimit: number; // Limite par défaut sans entrepôt (ex: 50)
}
```

### Règles Métier
1.  **RG-001 : Hard Cap** : On ne peut pas posséder plus de ressources que la limite de stockage (`inventory[res] <= limits[res]`).
2.  **RG-002 : Overflow** : Si la production dépasse le stockage, l'excédent est perdu (ou vendu auto à taux faible, optionnel).
3.  **RG-003 : Calcul Limites** : `Limit Totale = Base Limit + Somme(Capacités Bâtiments Stockage)`.
4.  **RG-004 : Atomicité** : Les transactions (coûts) doivent être atomiques (tout ou rien).

### Logique de Production (Loop)
- La production n'est **pas** continue à chaque frame.
- Elle est calculée par "Ticks" (ex: toutes les 1s ou 10s) ou à la demande lors d'une update.
- Pour l'affichage UI : on montre un taux estimé "par heure".
- Pour la logique réelle : on ajoute `Rate * DeltaTime`.

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN un stockage de bois de 100/100
WHEN une production de 10 bois arrive
THEN le stock reste à 100
AND l'excédent de 10 est ignoré (ou loggué comme perte)

GIVEN un coût de 50 Pierre
AND un stock de 40 Pierre
WHEN je tente l'achat
THEN la transaction échoue (retourne false)

GIVEN je construis un Entrepôt (+500 Capacité)
THEN la limite de stockage globale augmente immédiatement
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Ressources négatives ?
    - → Interdit par la logique `removeResource`. Throw error si tentative.
- **Scénario 2** : Précision décimale ?
    - → Stocker en `float` pour la précision des calculs temporels, mais afficher en `int` (floor) à l'utilisateur.

## 🎨 Maquettes/UI
- **Barre de Ressources** : Top bar affichant les ressources principales avec icône, quantité actuelle et barre de progression vers le max.
- **Tooltip** : Au survol, afficher "+120/h" (production) et "-50/h" (consommation).

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Definitions & Store (2h)
- [ ] Créer `resources.ts` (définitions).
- [ ] Implémenter le store `useResourceStore` avec actions `add`, `remove`, `hasEnough`.

### Étape 2 : Logic (2h)
- [ ] Implémenter le calcul dynamique des limites (basé sur les bâtiments présents).
- [ ] Créer un hook `useProductionRate` pour l'UI.

### Étape 3 : UI (2h)
- [ ] Créer le composant `ResourceBar`.
- [ ] Intégrer les alertes visuelles (stock plein, stock vide).

**Effort Total Estimé** : 6 heures
