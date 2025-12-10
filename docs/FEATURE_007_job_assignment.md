# Feature 007 : Job Assignment

## 📋 Vue d'Ensemble
Cette feature fait le lien entre les Villageois (#005) et les Bâtiments (#003). Elle gère l'assignation d'un travailleur à un poste, calcule la productivité résultante et déclenche la production de ressources.

## 🎯 Objectifs Métier
- [ ] Permettre d'assigner/désassigner un villageois à un bâtiment.
- [ ] Calculer la productivité en temps réel (Base * Multiplicateurs).
- [ ] Exécuter la boucle de production.

## 🔗 Dépendances
**Prérequis** :
- Feature #003 (Building System).
- Feature #005 (Villager Core).
- Feature #006 (Scheduling System).

**Impacte** :
- Feature #004 (Resource System) : Reçoit les ressources produites.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
// Extension du Building State
interface BuildingProductionState {
  assignedVillagerId: string | null;
  currentEfficiency: number; // % (ex: 1.2 pour 120%)
  lastProductionTick: number;
}

// Formule de Production
// Production = BaseRate * VillagerLevelBonus * HappinessBonus * FatigueMalus
```

### Règles Métier
1.  **RG-001 : Unicité** : Un villageois ne peut avoir qu'un seul job à la fois. Un bâtiment (niveau 1) ne peut avoir qu'un seul travailleur.
2.  **RG-002 : Condition de Production** :
    - Le bâtiment doit avoir un travailleur assigné.
    - L'activité actuelle du travailleur (selon Schedule #006) doit être `work`.
    - Le stockage du bâtiment ne doit pas être plein.
3.  **RG-003 : Gain XP** : Chaque cycle de production rapporte de l'XP au villageois assigné.

### Boucle de Jeu (Game Loop)
```typescript
function gameTick(deltaTime) {
  buildings.forEach(building => {
    if (canProduce(building)) {
      const amount = calculateProduction(building) * deltaTime;
      addResourceToStorage(building, amount);
      giveXpToVillager(building.assignedVillagerId, amount);
    }
  });
}
```

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN un champ de blé (Base: 10/h) et un fermier niveau 1 (Bonus: 0%)
WHEN le fermier travaille pendant 1 heure
THEN 10 Blé sont ajoutés au stock

GIVEN un fermier fatigué (Malus -50%)
WHEN il travaille pendant 1 heure
THEN seulement 5 Blé sont produits

GIVEN il est 20h (Heure de repos planifiée)
WHEN le temps passe
THEN aucune ressource n'est produite, même si le fermier est assigné
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Suppression du bâtiment avec travailleur ?
    - → Le travailleur est automatiquement désassigné (jobId = null).
- **Scénario 2** : Changement de métier ?
    - → Si on assigne un Mineur à une Ferme, il perd ses bonus de métier (ou garde son niveau global mais pas de bonus spécialisation). Pour MVP : Niveau unique générique.

## 🎨 Maquettes/UI
- **Slot Travailleur** : Sur la fiche bâtiment, un emplacement pour "glisser" un villageois ou bouton "Assigner".
- **Indicateur Production** : Petite barre de progression ou animation au-dessus du bâtiment quand il produit activement.
- **Status "Zzz"** : Icône de sommeil au-dessus du bâtiment si le travailleur assigné est en repos.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Logic (3h)
- [ ] Implémenter les actions `assignJob` et `unassignJob`.
- [ ] Implémenter la fonction `calculateEfficiency(villager, building)`.

### Étape 2 : Production Loop (3h)
- [ ] Créer le `ProductionSystem` qui tourne dans la boucle principale (useFrame ou interval).
- [ ] Connecter au Resource System pour l'ajout effectif.

### Étape 3 : UI (2h)
- [ ] Ajouter les contrôles d'assignation dans l'UI Bâtiment.
- [ ] Ajouter les feedbacks visuels d'état (Au travail / En pause).

**Effort Total Estimé** : 8 heures
