# Feature 008 : Research System

## 📋 Vue d'Ensemble
Le système de recherche permet de débloquer de nouvelles technologies, bâtiments et bonus passifs. Il donne un but à long terme et structure la progression du joueur.

## 🎯 Objectifs Métier
- [ ] Proposer un arbre de technologies (Tech Tree).
- [ ] Permettre de dépenser des ressources pour débloquer des nœuds.
- [ ] Appliquer les effets des recherches débloquées (nouveaux bâtiments, bonus stats).

## 🔗 Dépendances
**Prérequis** :
- Feature #004 (Resource System) pour les coûts.

**Impacte** :
- Feature #003 (Building System) : Débloque des types de bâtiments.
- Feature #007 (Job Assignment) : Améliore la productivité globale.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface TechNode {
  id: string;
  name: string;
  description: string;
  cost: ResourceAmount[];
  duration: number; // Temps de recherche en secondes
  prerequisites: string[]; // IDs des techs requises
  effects: TechEffect[];
}

type TechEffect = 
  | { type: 'unlock_building', buildingId: string }
  | { type: 'production_bonus', resource: string, value: number } // ex: +0.1 pour +10%
  | { type: 'unlock_feature', feature: string }; // ex: 'trade_routes'

interface ResearchState {
  unlockedTechs: string[];
  activeResearch: {
    techId: string;
    startTime: number;
    endTime: number;
  } | null;
}
```

### Règles Métier
1.  **RG-001 : Séquentialité** : On ne peut lancer une recherche que si ses prérequis sont débloqués.
2.  **RG-002 : Unicité** : Une seule recherche active à la fois (sauf bonus spécial).
3.  **RG-003 : Coût** : Le coût est payé au lancement. Pas de remboursement si annulation (ou partiel, MVP = pas d'annulation).

### Contenu Initial (Exemple)
- **Agriculture I** : Débloque Ferme niveau 2.
- **Maçonnerie** : Débloque Routes Pavées.
- **Gestion du Temps** : Débloque outils de planning avancés.

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN l'arbre de recherche
WHEN je clique sur une tech verrouillée sans avoir les prérequis
THEN le bouton "Rechercher" est désactivé/invisible

GIVEN une recherche lancée (Durée: 1h)
WHEN 1h s'écoule
THEN la recherche passe en "Terminée"
AND les bonus sont appliqués (ex: production blé +10%)

GIVEN je débloque "Maçonnerie"
THEN le bâtiment "Route Pavée" apparaît dans le menu construction
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Recherche terminée pendant offline ?
    - → Au lancement, vérifier `Date.now() > endTime`. Si oui, valider la recherche et notifier le joueur.

## 🎨 Maquettes/UI
- **Arbre Tech** : Vue scrollable (canvas ou HTML) avec des nœuds connectés par des lignes.
- **Couleurs** : Gris (verrouillé), Bleu (disponible), Vert (débloqué), Jaune (en cours).
- **Popup Détail** : Affiche description, coût, et temps requis.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Data & Store (3h)
- [ ] Définir la liste des Techs (`technologies.ts`).
- [ ] Implémenter le store `useResearchStore` (startResearch, completeResearch).

### Étape 2 : Effect System (2h)
- [ ] Créer un hook ou utilitaire `getTechBonuses()` qui agrège les effets pour les autres systèmes.

### Étape 3 : UI (3h)
- [ ] Créer le composant `TechTree`.
- [ ] Créer les notifications de fin de recherche.

**Effort Total Estimé** : 8 heures
