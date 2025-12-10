# Feature 010 : Events & Seasons

## 📋 Vue d'Ensemble
Ce système apporte de la variété et du dynamisme au jeu via un cycle de saisons (impactant le visuel et le gameplay) et des événements hebdomadaires récurrents.

## 🎯 Objectifs Métier
- [ ] Simuler 4 saisons avec impacts visuels et statistiques.
- [ ] Gérer des événements temporels (ex: Marché du Samedi).
- [ ] Casser la monotonie du gameplay idle.

## 🔗 Dépendances
**Prérequis** :
- Feature #001 (Core Architecture) pour l'horloge.
- Feature #004 (Resource System) pour les modificateurs de production.

**Impacte** :
- Feature #009 (UI) : Changement de thème/couleurs selon saison.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
type Season = 'spring' | 'summer' | 'autumn' | 'winter';

interface SeasonConfig {
  id: Season;
  name: string;
  months: number[]; // [3, 4, 5] pour Printemps
  modifiers: {
    resource: string;
    multiplier: number;
  }[];
  visualTheme: string; // Class CSS ou Asset ID
}

interface GameEvent {
  id: string;
  name: string;
  type: 'weekly' | 'seasonal' | 'random';
  condition: (date: Date) => boolean;
  active: boolean;
  rewards: any[];
}
```

### Règles Métier
1.  **RG-001 : Cycle Saisonnier** : Basé sur le mois réel.
    - Printemps : Mars-Mai (+Prod Agricole).
    - Été : Juin-Août (+Conso Eau).
    - Automne : Sept-Nov (+Récolte).
    - Hiver : Déc-Fév (-Prod, +Recherche).
2.  **RG-002 : Événements Weekend** :
    - Samedi 14h-18h : "Grand Marché" (Bonus commerce).
    - Dimanche : "Pause Nature" (Bonus repos).

### Implémentation Visuelle
- **Overlay Saison** : Un filtre couleur léger sur le canvas PixiJS.
- **Particules** : Feuilles qui tombent (Automne), Neige (Hiver).
- **UI** : Icône de saison à côté de l'horloge.

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN nous sommes en Décembre
WHEN je lance le jeu
THEN le décor est enneigé (Hiver)
AND la production agricole a un malus de -20%

GIVEN nous sommes Samedi 15h
WHEN je joue
THEN l'événement "Grand Marché" est actif
AND une notification m'invite à y participer
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Changement de mois pendant une session ?
    - → Vérifier la saison à chaque minute ou heure. Transition douce si changement.

## 🎨 Maquettes/UI
- **Widget Météo/Saison** : Petit encart dans le HUD indiquant "Hiver - Jour 12".
- **Bannière Événement** : Apparaît en haut de l'écran quand un événement est actif.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Season Logic (2h)
- [ ] Implémenter `getCurrentSeason(date)`.
- [ ] Créer le store `useSeasonStore` avec les modificateurs actifs.

### Étape 2 : Event System (3h)
- [ ] Créer le gestionnaire d'événements (Scheduler).
- [ ] Implémenter les triggers temporels.

### Étape 3 : Visuals (3h)
- [ ] Intégrer les assets saisonniers (couleurs, particules) dans PixiJS.
- [ ] Mettre à jour l'UI pour refléter l'état.

**Effort Total Estimé** : 8 heures
