# Feature 005 : Villager Core

## 📋 Vue d'Ensemble
Les villageois sont les agents actifs du jeu. Ils peuplent le village, travaillent dans les bâtiments et ont des besoins (bonheur, repos). Cette feature définit leur entité, leur cycle de vie (recrutement, départ) et leurs statistiques de base.

## 🎯 Objectifs Métier
- [ ] Gérer une population de villageois persistants.
- [ ] Simuler des stats individuelles (Bonheur, Fatigue, XP).
- [ ] Gérer le recrutement et l'assignation de logement.

## 🔗 Dépendances
**Prérequis** :
- Feature #001 (Core Architecture).

**Impacte** :
- Feature #006 (Scheduling) contrôle leur temps.
- Feature #007 (Job Assignment) utilise leurs stats pour la production.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface Villager {
  id: string;
  name: string;
  avatarId: string; // Référence à un asset visuel
  level: number;
  xp: number;
  
  stats: {
    happiness: number; // 0-100
    fatigue: number; // 0-100
    health: number; // 0-100
  };
  
  traits: VillagerTrait[]; // ex: ['hardworking', 'night_owl']
  
  jobId: string | null; // Building ID
  homeId: string | null; // Building ID
  
  joinedAt: number;
}

interface VillagerTrait {
  id: string;
  name: string;
  effect: (stats: VillagerStats) => VillagerStats; // Modificateur fonctionnel
}
```

### Règles Métier
1.  **RG-001 : Limite Population** : `Population Max = Somme(Lits dans Habitations)`. On ne peut pas recruter au-delà.
2.  **RG-002 : Recrutement** :
    - Automatique si `Population < Max` (1 arrivée toutes les X heures).
    - Ou via événement/action manuelle.
3.  **RG-003 : Impact Bonheur** :
    - Bonheur > 80% : Bonus XP +10%.
    - Bonheur < 20% : Risque de départ (ou grève/arrêt production).
4.  **RG-004 : Impact Fatigue** :
    - Fatigue > 80% : Vitesse production -50%.
    - Fatigue 100% : Arrêt travail (maladie/épuisement).

### Génération Procédurale
- Noms aléatoires (liste pré-définie).
- Avatar aléatoire (combinaison corps/tête/accessoire).
- Traits aléatoires à la création (1 positif, chance de 1 négatif).

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN un village avec 2 lits et 1 villageois
WHEN j'attends le délai de recrutement
THEN un nouveau villageois apparaît
AND la population passe à 2/2

GIVEN un villageois avec 90% de fatigue
WHEN il travaille
THEN sa production est réduite (malus fatigue)
AND sa fatigue augmente encore

GIVEN je construis une nouvelle maison
THEN la capacité max de population augmente
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Destruction de maison avec habitants ?
    - → Interdit tant que les habitants n'ont pas été réassignés ou expulsés (départ du village).
- **Scénario 2** : Mort ?
    - → Pas de mort dans ce jeu (ton "cozy"). Juste départ ou maladie (repos forcé).

## 🎨 Maquettes/UI
- **Liste Villageois** : Tableau ou grille de cartes montrant Avatar, Nom, Métier, Barres (Bonheur/Fatigue).
- **Fiche Détail** : Modal avec historique, traits, et options de gestion.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Model & Generator (3h)
- [ ] Définir les interfaces et types.
- [ ] Créer le générateur de villageois (Noms, Avatars, Traits).

### Étape 2 : Store Logic (3h)
- [ ] Implémenter `useVillagerStore` (add, remove, updateStats).
- [ ] Implémenter la boucle de régulation (recrutement auto).

### Étape 3 : UI (2h)
- [ ] Créer le composant `VillagerList`.
- [ ] Créer le composant `VillagerCard`.

**Effort Total Estimé** : 8 heures
