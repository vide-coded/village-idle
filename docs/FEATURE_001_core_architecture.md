# Feature 001 : Core Architecture

## 📋 Vue d'Ensemble
Cette feature établit les fondations techniques du projet. Elle configure l'environnement de développement, la stack technologique (React, Firebase, PixiJS), et l'architecture globale de l'application pour supporter un jeu incrémental performant et scalable.

## 🎯 Objectifs Métier
- [ ] Mettre en place un environnement de développement stable et reproductible.
- [ ] Assurer la persistance des données joueurs via Firebase.
- [ ] Garantir une performance fluide (60 FPS) pour le rendu du village.

## 🔗 Dépendances
**Prérequis** :
- Aucun (Feature racine)

**Impacte** :
- Toutes les autres features dépendent de cette architecture.

---

## 📐 Spécifications Techniques

### Modèle de Données (Global Store)
```typescript
interface GameState {
  user: UserProfile | null;
  village: VillageData | null;
  settings: GameSettings;
  lastSaveTime: number;
}

interface UserProfile {
  uid: string;
  email: string; // ou null si anonyme
  displayName: string;
  createdAt: number;
}

interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  notificationsEnabled: boolean;
  language: 'fr' | 'en';
}
```

### Architecture Technique
- **Frontend Framework** : React 18+ avec TypeScript.
- **State Management** : Zustand (pour sa légèreté et performance).
- **Rendering Engine** : PixiJS (v7+) pour le rendu performant de la grille et des entités.
- **Styling** : Tailwind CSS pour l'UI overlay.
- **Backend/DB** : Firebase (Auth, Firestore, Cloud Functions).
- **Build Tool** : Vite.

### Règles Techniques
1.  **RG-001 : Offline First** : Le jeu doit être jouable hors ligne (sauf fonctionnalités sociales). La synchronisation se fait au retour de la connexion.
2.  **RG-002 : Auto-Save** : Sauvegarde locale (LocalStorage/IndexedDB) toutes les 30 secondes + Sync Firestore si connecté.
3.  **RG-003 : Performance** : Le bundle initial doit être < 2MB (gzip). Lazy loading des routes non-critiques.

### Structure du Projet
```
/src
  /assets       # Images, sons, fonts
  /components   # Composants React UI (HUD, Menus)
  /config       # Constantes, configuration Firebase
  /features     # Logique métier découpée par feature
  /hooks        # Custom React hooks
  /lib          # Wrappers tiers (Pixi, Firebase)
  /renderer     # Logique PixiJS (Scenes, Sprites)
  /store        # Stores Zustand
  /types        # Définitions TypeScript partagées
  /utils        # Fonctions utilitaires
```

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN un nouvel environnement de développement
WHEN j'exécute `npm install` et `npm run dev`
THEN l'application se lance sans erreur sur localhost:5173

GIVEN un utilisateur non connecté
WHEN il lance le jeu pour la première fois
THEN un compte anonyme Firebase est créé silencieusement
AND l'état initial du jeu est chargé

GIVEN un utilisateur jouant hors ligne
WHEN il gagne des ressources et ferme le jeu
THEN sa progression est sauvegardée localement
AND sera synchronisée à la prochaine connexion
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Échec de connexion Firebase ?
    - → Fallback sur le mode hors ligne complet avec avertissement discret.
- **Scénario 2** : Conflit de sauvegarde (Local vs Cloud) ?
    - → La sauvegarde Cloud la plus récente (timestamp) gagne, sauf si la locale est beaucoup plus avancée (prompt utilisateur).

## 📊 Indicateurs de Performance
- **First Contentful Paint (FCP)** : < 1.5s
- **Time to Interactive (TTI)** : < 2.0s
- **Lighthouse Score** : > 90 (Performance, Accessibility, Best Practices)

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Setup (2h)
- [ ] Initialiser projet Vite + React + TS
- [ ] Configurer ESLint, Prettier, Husky
- [ ] Installer Tailwind CSS

### Étape 2 : Intégration Core Libs (3h)
- [ ] Configurer Firebase SDK (Auth, Firestore)
- [ ] Configurer Zustand store
- [ ] Configurer PixiJS Canvas component

### Étape 3 : Routing & Layout (2h)
- [ ] Mettre en place React Router
- [ ] Créer Layout principal (Canvas en background + UI Overlay layer)

### Étape 4 : CI/CD (1h)
- [ ] Configurer GitHub Actions pour build & test
- [ ] Configurer déploiement automatique (Vercel/Netlify/Firebase Hosting)

**Effort Total Estimé** : 8 heures
