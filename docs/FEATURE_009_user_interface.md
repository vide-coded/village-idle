# Feature 009 : User Interface

## 📋 Vue d'Ensemble
Cette feature englobe l'interface utilisateur globale (HUD), la navigation, et l'expérience utilisateur (UX). Elle unifie les composants visuels des autres features dans une interface cohérente et responsive.

## 🎯 Objectifs Métier
- [ ] Fournir une navigation fluide entre les vues (Village, Gestion, Carte, etc.).
- [ ] Afficher les informations critiques en permanence (Ressources, Alertes).
- [ ] Assurer une expérience responsive (Mobile First / Desktop compatible).

## 🔗 Dépendances
**Prérequis** :
- Feature #001 (Core Architecture) pour le setup Tailwind/React.
- Toutes les features de gameplay pour le contenu des écrans.

---

## 📐 Spécifications Techniques

### Structure UI
- **HUD (Heads-Up Display)** :
    - **Top Bar** : Ressources, Niveau Joueur, Paramètres.
    - **Bottom Bar (Mobile)** ou **Side Bar (Desktop)** : Navigation principale (Construire, Villageois, Recherche, Social).
    - **Toast/Notifications** : Overlay temporaire pour feedbacks (ex: "Sauvegarde effectuée").

### Design System (Rappel)
- **Font** : Quicksand (Titres), Inter (Corps).
- **Couleurs** : Palette Pastel / Cozy.
- **Composants** : Boutons arrondis, Cards avec ombre douce, Modals avec backdrop blur.

### Navigation
- **Routeur** : React Router.
- **Vues** :
    - `/` : Vue Village (Canvas PixiJS en fond + HUD).
    - `/villagers` : Liste gestion villageois.
    - `/tech` : Arbre de recherche.
    - `/social` : Routes commerciales & Amis.
    - `/settings` : Options.

### Règles UX
1.  **RG-001 : Feedback** : Toute action utilisateur doit avoir un feedback visuel immédiat (clic, hover, loading).
2.  **RG-002 : Accessibilité** : Contraste suffisant, zones de clic larges sur mobile (>44px).
3.  **RG-003 : Non-intrusif** : L'UI ne doit pas masquer le village inutilement. Les menus sont rétractables ou semi-transparents.

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN je suis sur mobile
WHEN je clique sur l'icône "Marteau" dans la bottom bar
THEN le menu de construction s'ouvre en "Drawer" (glissement du bas)

GIVEN une notification "Recherche terminée"
WHEN elle apparaît
THEN elle reste 3 secondes puis disparaît en fondu
AND elle est stockée dans un historique de notifications

GIVEN je change la taille de la fenêtre
THEN l'interface s'adapte (Responsive) sans casser le layout
```

## 🎨 Maquettes/UI
- **Wireframes** : À réaliser sur Figma (voir section Roadmap du document principal).
- **Icons** : Utiliser une librairie comme `lucide-react` ou `heroicons` pour la cohérence.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Layout & Navigation (3h)
- [ ] Créer le `MainLayout` avec TopBar et NavBar.
- [ ] Configurer les routes.

### Étape 2 : Common Components (4h)
- [ ] Créer la librairie de composants de base (Button, Card, Modal, Drawer, Tooltip).
- [ ] Mettre en place le système de Toasts.

### Étape 3 : Polish (3h)
- [ ] Ajouter les animations (Framer Motion ou CSS transitions).
- [ ] Vérifier le responsive sur différentes résolutions.

**Effort Total Estimé** : 10 heures
