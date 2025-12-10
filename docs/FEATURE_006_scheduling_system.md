# Feature 006 : Scheduling System

## 📋 Vue d'Ensemble
Le système d'horaires est la mécanique unique de "Village Idle". Il impose des contraintes réalistes (35h/semaine, weekends chômés) pour promouvoir l'équilibre vie-travail. Il gère le temps in-game synchronisé avec le temps réel.

## 🎯 Objectifs Métier
- [ ] Permettre au joueur de définir l'emploi du temps de chaque villageois.
- [ ] Faire respecter les contraintes légales (max 35h, pas de weekend).
- [ ] Calculer l'état (Travail/Repos/Loisir) à tout moment T.

## 🔗 Dépendances
**Prérequis** :
- Feature #005 (Villager Core).

**Impacte** :
- Feature #007 (Job Assignment) : La production ne se fait que pendant les heures "Travail".

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
type ActivityType = 'work' | 'rest' | 'leisure' | 'sleep';

interface WeeklySchedule {
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule; // Forcé à Rest/Leisure
  sunday: DaySchedule;   // Forcé à Rest/Leisure
}

interface DaySchedule {
  blocks: ScheduleBlock[]; // Liste ordonnée
}

interface ScheduleBlock {
  startHour: number; // 0-23
  endHour: number;   // 0-23
  activity: ActivityType;
}
```

### Règles Métier
1.  **RG-001 : Sync Temps Réel** : L'heure du jeu = Heure locale du joueur.
2.  **RG-002 : Limite 35h** : La somme des heures `activity === 'work'` sur la semaine ne doit pas dépasser 35.
3.  **RG-003 : Weekend Sacré** : Impossible d'assigner `work` le Samedi et Dimanche.
4.  **RG-004 : Calcul Fatigue** :
    - Heure de Travail : Fatigue +2
    - Heure de Repos : Fatigue -1.5
    - Heure de Sommeil : Fatigue -3

### Algorithme de Vérification
À chaque modification du planning :
1. Calculer total heures travail.
2. Si > 35h → Rejeter modification + Message erreur.
3. Si tentative modif weekend → Rejeter + Message "C'est le weekend !".

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN un villageois avec 30h de travail planifiées
WHEN j'ajoute un bloc de 6h de travail
THEN l'action est bloquée (Total 36h > 35h)
AND un message explique la limite légale

GIVEN nous sommes Samedi 14h
WHEN je vérifie l'état d'un villageois
THEN il est en "Repos" ou "Loisir"
AND il ne produit aucune ressource

GIVEN un villageois qui dort (22h-06h)
WHEN le temps passe
THEN sa fatigue diminue rapidement
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Changement de fuseau horaire du joueur ?
    - → Se baser sur l'heure UTC du serveur ou l'heure locale détectée au lancement. Pour MVP, confiance en l'heure device (anti-cheat plus tard).
- **Scénario 2** : Joueur triche en changeant l'heure système ?
    - → Accepter pour le MVP (jeu solo non compétitif). Pour version finale, check serveur NTP.

## 🎨 Maquettes/UI
- **Vue Planning** : Grille type "Google Calendar" simplifiée.
- **Drag & Drop** : Créer des blocs de travail colorés.
- **Jauge 35h** : Une barre de progression "Heures travaillées" qui devient rouge si proche de la limite.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Logic & Validation (3h)
- [ ] Implémenter les structures de données Schedule.
- [ ] Créer les fonctions de validation (check 35h, check weekend).
- [ ] Créer la fonction `getCurrentActivity(schedule, date)`.

### Étape 2 : State Integration (2h)
- [ ] Ajouter le schedule au store Villager.
- [ ] Implémenter la boucle de mise à jour de fatigue basée sur l'activité courante.

### Étape 3 : UI (4h)
- [ ] Créer le composant `ScheduleEditor` (complexe).
- [ ] Intégrer les feedbacks visuels (jauges, alertes).

**Effort Total Estimé** : 9 heures
