# 📚 VILLAGE IDLE - DOCUMENTATION COMPLÈTE DU JEU

---

## 📋 TABLE DES MATIÈRES

1. [Vue d'Ensemble](#1-vue-densemble)
2. [Concept Central & Philosophie](#2-concept-central--philosophie)
3. [Monde du Jeu](#3-monde-du-jeu)
4. [Système de Grille & Construction](#4-système-de-grille--construction)
5. [Personnages & Villageois](#5-personnages--villageois)
6. [Ressources & Production](#6-ressources--production)
7. [Système d'Horaires (Mécanique Unique)](#7-système-dhoraires-mécanique-unique)
8. [Progression & Amélioration](#8-progression--amélioration)
9. [Système Social & Routes Commerciales](#9-système-social--routes-commerciales)
10. [Événements & Saisons](#10-événements--saisons)
11. [Système Publicitaire Local](#11-système-publicitaire-local)
12. [Interface Utilisateur](#12-interface-utilisateur)
13. [Monétisation](#13-monétisation)
14. [Direction Artistique](#14-direction-artistique)
15. [Architecture Technique](#15-architecture-technique)
16. [Roadmap de Développement](#16-roadmap-de-développement)

---

## 1. VUE D'ENSEMBLE

### 1.1 Pitch du Jeu
**Village Idle** est un jeu de gestion de village idle/incremental qui célèbre l'équilibre vie professionnelle/personnelle en intégrant des mécaniques de travail réalistes (35h/semaine, weekends libres) et connecte le virtuel au monde réel via des partenariats avec des commerces locaux.

### 1.2 Proposition de Valeur Unique (USP)
- ⏰ **Horaires de travail réalistes** : Les villageois travaillent max 35h/semaine, pas le weekend
- 🌍 **Connexion au monde réel** : Publicités de commerces locaux transformées en vraies réductions IRL
- 🤝 **Social non-compétitif** : Collaboration entre joueurs via routes commerciales et événements communautaires
- 🎨 **Esthétique apaisante** : Palette pastel, animations douces, gameplay zen

### 1.3 Plateformes Cibles
- **Phase 1** : Web (PWA - Progressive Web App)
- **Phase 2** : Mobile (iOS/Android via wrapper PWA)
- **Phase 3** : Native mobile si succès

### 1.4 Public Cible
- **Primaire** : 25-45 ans, actifs, apprécient les jeux casual/idle
- **Secondaire** : Familles, joueurs occasionnels cherchant une expérience relaxante
- **Géographique** : Focus initial sur Bordeaux, puis expansion France

---

## 2. CONCEPT CENTRAL & PHILOSOPHIE

### 2.1 Piliers de Design

#### 2.1.1 Équilibre & Bien-être
- Le jeu **récompense** le respect des horaires de travail
- Le jeu **punit doucement** la surcharge de travail (baisse de bonheur = baisse de productivité)
- Les weekends sont **exclusivement** dédiés aux activités sociales
- Message sous-jacent : "Prendre soin de soi = meilleure productivité"

#### 2.1.2 Connexion Locale
- Ancrer le jeu dans la réalité géographique du joueur
- Créer un pont entre communauté virtuelle et communauté physique
- Valoriser les commerces de proximité

#### 2.1.3 Collaboration > Compétition
- Pas de classement global agressif
- Événements collaboratifs où tout le monde gagne
- Entraide entre villages via échanges commerciaux

#### 2.1.4 Respect du Temps
- Jeu idle : progression même déconnecté
- Sessions courtes possibles (5-10 min)
- Pas de FOMO (Fear Of Missing Out) agressif
- Récompense la déconnexion dominicale

### 2.2 Boucle de Gameplay Centrale

```
BOUCLE QUOTIDIENNE (5-10 min/jour en semaine)
1. Connexion
2. Récolte des ressources produites
3. Ajustement des horaires si besoin
4. Placement de nouveaux bâtiments
5. Lancement de recherches
6. Check routes commerciales
7. Déconnexion

BOUCLE HEBDOMADAIRE
Lundi-Vendredi : Production automatique selon horaires
Samedi : Événements communautaires (1-2h)
Dimanche : Activités IRL encouragées + repos

BOUCLE MENSUELLE
- Nouveaux événements thématiques
- Nouvelles saisons in-game
- Nouveaux commerces partenaires
- Objectifs mensuels collectifs
```

---

## 3. MONDE DU JEU

### 3.1 Setting
Un univers de villages paisibles inspirés de l'Europe médiévale/Renaissance, mais avec une touche contemporaine (pas de guerre, focus sur l'artisanat et le commerce).

### 3.2 Lore Légère
Tu es un nouveau Maire arrivé dans un petit terrain vide. Ton objectif : construire un village prospère où les habitants vivent heureux, en équilibre, tout en tissant des liens avec les villages voisins.

### 3.3 Ton Narratif
- Chaleureux et bienveillant
- Léger et humoristique (pas de drame)
- Éducatif subtilement (sur l'équilibre vie/travail)
- Messages via "lettres" du Conseil des Maires ou des villageois

---

## 4. SYSTÈME DE GRILLE & CONSTRUCTION

### 4.1 La Grille de Base

#### 4.1.1 Caractéristiques
- **Taille initiale** : 16×16 blocs (256 blocs totaux)
- **Taille d'un bloc** : 1 unité (tous les bâtiments = 1 bloc)
- **Expansion** : Déblocage de carrés 16×16 adjacents (haut, bas, gauche, droite)
- **Limite théorique** : Illimitée (mais coût exponentiel)

#### 4.1.2 Types de Blocs
1. **Vide** : Rien, peut être construit dessus
2. **Route** : Nécessaire pour transport de ressources
3. **Bâtiment** : Construction fonctionnelle

### 4.2 Types de Bâtiments

#### 4.2.1 Bâtiments de Production
Produisent des ressources primaires.

| Bâtiment | Ressource | Coût Initial | Temps Production | Capacité Stockage |
|----------|-----------|--------------|------------------|-------------------|
| **Champ de Blé** | Blé | 10 Bois | 30 min | 100 |
| **Forêt** | Bois | 5 Pierre | 20 min | 100 |
| **Mine de Pierre** | Pierre | 20 Bois | 45 min | 150 |
| **Puits** | Eau | Gratuit | 10 min | 50 |
| **Carrière de Fer** | Fer | 50 Pierre, 20 Bois | 60 min | 100 |
| **Ruche** | Miel | 30 Bois | 90 min | 50 |
| **Étang** | Poisson | 40 Pierre | 120 min | 75 |

#### 4.2.2 Bâtiments de Transformation
Consomment des ressources primaires pour créer des ressources secondaires.

| Bâtiment | Entrée | Sortie | Coût Construction |
|----------|--------|--------|-------------------|
| **Boulangerie** | 2 Blé + 1 Eau | 1 Pain | 50 Bois, 30 Pierre |
| **Scierie** | 1 Bois brut | 2 Planches | 40 Pierre, 20 Fer |
| **Forge** | 2 Fer + 1 Bois | 1 Outil | 100 Pierre, 50 Fer |
| **Poterie** | 3 Pierre + 1 Eau | 1 Poterie | 60 Bois, 40 Pierre |
| **Atelier Textile** | 4 Lin + 2 Eau | 1 Tissu | 80 Bois, 60 Pierre |

#### 4.2.3 Bâtiments de Stockage
Stockent les ressources.

| Bâtiment | Type | Capacité | Coût |
|----------|------|----------|------|
| **Grenier** | Blé uniquement | 500 | 30 Bois, 20 Pierre |
| **Bûcher** | Bois uniquement | 500 | 40 Pierre |
| **Entrepôt de Pierre** | Pierre uniquement | 750 | 50 Bois, 30 Pierre |
| **Entrepôt Général** | Toutes ressources | 200 (total) | 100 Bois, 100 Pierre |
| **Chambre Froide** | Denrées périssables | 300 | 80 Bois, 60 Pierre, 20 Fer |

#### 4.2.4 Bâtiments de Recherche
Permettent d'améliorer la production et débloquer de nouvelles technologies.

| Bâtiment | Fonction | Coût | Slots Recherche |
|----------|----------|------|-----------------|
| **Laboratoire Niveau 1** | Recherches basiques | 100 Bois, 100 Pierre | 1 |
| **Laboratoire Niveau 2** | Recherches avancées | 200 Bois, 200 Pierre, 50 Fer | 2 |
| **Laboratoire Niveau 3** | Recherches expertes | 500 Bois, 500 Pierre, 200 Fer | 3 |

#### 4.2.5 Bâtiments Résidentiels
Logent les villageois.

| Bâtiment | Capacité | Coût | Bonus |
|----------|----------|------|-------|
| **Cabane** | 1 villageois | 20 Bois | Aucun |
| **Maison** | 2 villageois | 50 Bois, 30 Pierre | +5% bonheur |
| **Maison Confortable** | 3 villageois | 100 Bois, 80 Pierre, 20 Fer | +10% bonheur |
| **Villa** | 5 villageois | 300 Bois, 200 Pierre, 100 Fer | +20% bonheur |

#### 4.2.6 Bâtiments Sociaux
Améliorent le bonheur et permettent des activités hors travail.

| Bâtiment | Fonction | Coût | Bonus |
|----------|----------|------|-------|
| **Place du Village** | Hub social + Slot pub obligatoire | 50 Bois, 50 Pierre | +5% bonheur global |
| **Taverne** | Activités sociales soir/weekend + Slot pub optionnel | 80 Bois, 60 Pierre | +10% bonheur, restaure moral |
| **Parc** | Repos, détente | 40 Bois | +8% bonheur |
| **Bibliothèque** | Accélère recherche +20% | 150 Bois, 100 Pierre | Bonus intellectuel |
| **Marché Couvert** | Hub commercial + Slot pub optionnel | 120 Bois, 100 Pierre | +10% efficacité échanges |

#### 4.2.7 Bâtiments Spéciaux
Déblocables via quêtes ou événements.

| Bâtiment | Fonction | Déblocage |
|----------|----------|-----------|
| **Monument du Village** | Prestige, cosmétique | Quête "Prospérité" |
| **Portail Commercial** | Hub routes commerciales | 5 routes actives |
| **Tour de Guet** | Annonce événements | Événement spécial |
| **Fontaine Enchantée** | +15% production toutes ressources | Quête légendaire |

### 4.3 Système de Routes

#### 4.3.1 Types de Routes
| Type | Vitesse Transport | Coût par Bloc | Unlock |
|------|-------------------|---------------|--------|
| **Chemin de Terre** | 1x | Gratuit | Début |
| **Route Pavée** | 1.5x | 2 Pierre | Recherche Niveau 1 |
| **Route Rapide** | 2x | 5 Pierre, 2 Fer | Recherche Niveau 2 |
| **Route Enchantée** | 3x | 10 Pierre, 5 Fer, 1 Cristal | Recherche Niveau 3 |

#### 4.3.2 Règles de Transport
- Les **ressources** doivent suivre les routes pour aller de Production → Stockage
- Les **personnages** peuvent se déplacer librement (pas obligés de suivre routes)
- Si pas de route : ressources restent sur place (alerte visuelle)
- Pathfinding automatique : le jeu calcule le chemin le plus court

### 4.4 Expansion du Village

#### 4.4.1 Déblocage de Nouveaux Carrés
```
Carré 2 (adjacent au 1er) : 500 Bois, 500 Pierre, 100 Fer
Carré 3 : 1000 Bois, 1000 Pierre, 300 Fer
Carré 4 : 2000 Bois, 2000 Pierre, 800 Fer
Carré N : Coût × 1.5^(N-1) (exponentiel)
```

#### 4.4.2 Disposition
```
        [Carré Nord]
              ↑
[Carré Ouest] ← [Carré Principal] → [Carré Est]
              ↓
        [Carré Sud]
```
- Possibilité de débloquer en diagonale une fois 2 carrés adjacents débloqués

### 4.5 Interface de Construction

#### 4.5.1 Mode Construction
- Clic sur un bloc vide → Menu de construction
- Catégories : Production / Transformation / Stockage / Résidentiel / Social / Routes
- Aperçu du bâtiment avant placement (fantôme transparent)
- Affichage des coûts en temps réel
- Bouton "Annuler" / "Valider"

#### 4.5.2 Mode Édition
- Déplacer un bâtiment : Coût = 10% du coût initial
- Supprimer un bâtiment : Récupère 50% des ressources
- Améliorer sur place : Menu contextuel sur le bâtiment

---

## 5. PERSONNAGES & VILLAGEOIS

### 5.1 Le Maire (Personnage Principal)

#### 5.1.1 Rôle
- **Avatar du joueur** dans le monde du jeu
- **Ne produit rien directement**
- **Gère** le village (construction, assignation, diplomatie)
- **Personnalisable** : nom, apparence basique

#### 5.1.2 Capacités Uniques
- Peut **interagir avec tous les bâtiments**
- Peut **négocier** avec d'autres villages
- Peut **lancer des recherches**
- Gain d'XP via objectifs complétés → Déblocage de bonus de Maire

### 5.2 Les Villageois

#### 5.2.1 Système de Recrutement

**Méthode 1 : Construction d'Habitations**
- Construire une Cabane → Arrivée d'un villageois aléatoire dans les 24h réelles
- Maison → 2 villageois
- Capacité max = Nombre total de lits disponibles

**Méthode 2 : Quêtes de Recrutement**
- Un voyageur apparaît aléatoirement
- Propose un défi : "Produisez 500 Pains en 3 jours"
- Récompense : Un villageois spécialisé rejoint

**Méthode 3 : Événements**
- Participer aux événements du weekend → Chances de recruter
- Festival communautaire → Villageois légendaire offert

**Méthode 4 : Recommandation Sociale**
- Un autre joueur peut "recommander" un de ses villageois en surplus
- Crée un double dans ton village (pas de perte pour lui)
- Limité à 1x/semaine pour éviter l'abus

#### 5.2.2 Métiers & Spécialisations

**Métiers Primaires (Production de base)**
| Métier | Ressource Produite | Bâtiment Associé |
|--------|-------------------|------------------|
| Fermier | Blé | Champ |
| Bûcheron | Bois | Forêt |
| Mineur | Pierre | Mine |
| Puisatier | Eau | Puits |
| Forgeron | Fer | Carrière/Forge |
| Apiculteur | Miel | Ruche |
| Pêcheur | Poisson | Étang |

**Métiers Secondaires (Transformation)**
| Métier | Crée | Bâtiment |
|--------|------|----------|
| Boulanger | Pain | Boulangerie |
| Menuisier | Planches | Scierie |
| Artisan | Outils | Forge |
| Potier | Poterie | Poterie |
| Tisserand | Tissu | Atelier |

**Métiers Spéciaux**
| Métier | Fonction | Recrutement |
|--------|----------|-------------|
| Chercheur | Accélère recherches +10% | Construire Bibliothèque |
| Marchand | +15% efficacité routes commerciales | Quête spéciale |
| Artiste | Crée décorations, +bonheur | Événement culturel |
| Explorateur | Réduit coût d'expansion -20% | Débloquer 5 carrés |

**Villageois Légendaires** (ultra-rares)
| Nom | Capacité Unique | Obtention |
|-----|----------------|-----------|
| Le Sage | Double vitesse de recherche | Quête finale |
| L'Inventeur | Débloques technologies avancées | Événement annuel |
| Le Diplomate | +2 routes commerciales simultanées | 50 échanges réussis |

#### 5.2.3 Système de Traits

Chaque villageois a 1-3 traits aléatoires affectant ses performances.

**Traits Positifs**
- **Travailleur** : +10% vitesse de production
- **Minutieux** : +15% qualité (moins de pertes)
- **Sociable** : +10% bonheur global du village
- **Endurant** : Peut travailler 40h/semaine sans pénalité
- **Chanceux** : 5% de ressources bonus aléatoires

**Traits Négatifs** (compensés par bonus ailleurs)
- **Paresseux** : -10% vitesse MAIS +20% bonheur personnel
- **Maladroit** : -5% qualité MAIS +15% vitesse
- **Solitaire** : -5% bonheur global MAIS +20% efficacité seul
- **Noctambule** : -10% production jour MAIS +30% production nuit

**Traits Neutres/Cosmétiques**
- Gourmand, Artiste, Rêveur, Aventurier (affectent dialogues/quêtes)

#### 5.2.4 Système de Niveaux

**Gain d'XP :**
- Chaque heure travaillée = 10 XP
- Compléter une production = 5 XP bonus
- Participer à un événement = 50 XP

**Niveaux & Bonus :**
```
Niveau 1 : Débutant (0 XP) - Aucun bonus
Niveau 2 : Apprenti (500 XP) - +5% vitesse
Niveau 3 : Compagnon (2000 XP) - +10% vitesse, +5% qualité
Niveau 4 : Artisan (5000 XP) - +15% vitesse, +10% qualité
Niveau 5 : Maître (10000 XP) - +25% vitesse, +15% qualité, Déblocage spécialisation
```

**Spécialisations (Niveau 5+) :**
Un Fermier Maître peut devenir :
- **Agriculteur Biologique** : +50% Blé mais -20% vitesse (qualité > quantité)
- **Industriel** : +100% vitesse mais -20% qualité (quantité > qualité)

#### 5.2.5 Besoins & Bonheur

**Indicateurs par Villageois :**
- 💚 **Bonheur** (0-100%) : Affecte la productivité
- 😴 **Fatigue** (0-100%) : Augmente avec heures travaillées, diminue avec repos
- 🏠 **Logement** : Qualité de l'habitation affecte bonheur
- 🍞 **Nourriture** : Consomme 1 Pain/jour (ou équivalent)

**Facteurs de Bonheur :**
| Facteur | Impact |
|---------|--------|
| Logement décent | +10% |
| Nourriture variée | +5% |
| Activités sociales | +15% |
| Horaires respectés (<35h) | +20% |
| Surcharge de travail (>35h) | -30% |
| Pas de bâtiment social | -10% |
| Relations avec autres villageois | +10% |

**Conséquences du Bonheur :**
- Bonheur > 80% : +20% production
- Bonheur 50-80% : Production normale
- Bonheur 20-50% : -20% production
- Bonheur < 20% : -50% production + Risque de départ du villageois

### 5.3 Interactions entre Villageois

#### 5.3.1 Relations
- Les villageois développent des **amitiés** au fil du temps (automatique)
- Affichage d'un graphe de relations dans le menu Village
- Amis proches : +5% bonheur mutuel

#### 5.3.2 Événements Sociaux Automatiques
- "Jean et Marie ont organisé un pique-nique → +10 bonheur pour tous"
- "Pierre a appris une nouvelle technique à Luc → Pierre gagne 50 XP"
- Purement narratif, pas d'interaction requise

---

## 6. RESSOURCES & PRODUCTION

### 6.1 Catégories de Ressources

#### 6.1.1 Ressources Primaires (Tier 1)
Extraites directement de l'environnement.

| Ressource | Icône | Source | Usage Principal |
|-----------|-------|--------|-----------------|
| **Bois** | 🪵 | Forêt | Construction, combustible |
| **Pierre** | 🪨 | Mine | Construction |
| **Blé** | 🌾 | Champ | Alimentation (transformation) |
| **Eau** | 💧 | Puits | Transformation, consommation |
| **Fer** | ⚙️ | Carrière | Outils, amélioration |

#### 6.1.2 Ressources Secondaires (Tier 2)
Créées par transformation.

| Ressource | Icône | Recette | Usage |
|-----------|-------|---------|-------|
| **Pain** | 🍞 | 2 Blé + 1 Eau | Nourrir villageois |
| **Planches** | 📐 | 1 Bois | Construction avancée |
| **Outils** | 🔨 | 2 Fer + 1 Bois | Amélioration production |
| **Poterie** | 🏺 | 3 Pierre + 1 Eau | Commerce, décoration |
| **Tissu** | 🧵 | 4 Lin + 2 Eau | Vêtements, confort |

#### 6.1.3 Ressources Rares (Tier 3)
Obtenues via événements, quêtes ou échanges.

| Ressource | Icône | Obtention | Usage |
|-----------|-------|-----------|-------|
| **Cristal** | 💎 | Événements, mine profonde | Recherches avancées |
| **Or** | 🪙 | Commerce, quêtes | Recrutement villageois rares |
| **Épices** | 🌶️ | Routes commerciales lointaines | Bonheur +15% |
| **Parchemins** | 📜 | Bibliothèque | Déblocage recettes |

#### 6.1.4 Ressources Spéciales
| Ressource | Obtention | Usage |
|-----------|-----------|-------|
| **Étoiles de Communauté** ⭐ | Événements sociaux | Déblocage cosmétiques, enchères |
| **Points de Réputation** 🏆 | Cartes postales, aides | Classement amical, déblocages |

### 6.2 Cycle de Production

#### 6.2.1 Production Automatique
```
1. Villageois assigné à un bâtiment de production
2. Pendant ses heures de travail programmées :
   - Toutes les X minutes : production d'une unité
   - Ressource stockée dans le bâtiment (capacité limitée)
3. Transport automatique vers entrepôt si route existante
4. Si entrepôt plein → production s'arrête (alerte)
```

#### 6.2.2 Multiplicateurs de Production

**Facteurs positifs :**
- Niveau du villageois : +5% à +25%
- Bonheur élevé : +20%
- Outils améliorés : +10% à +50%
- Recherches : +10% par niveau
- Bonus saisonniers : variables

**Facteurs négatifs :**
- Fatigue : -10% à -50%
- Bonheur faible : -20% à -50%
- Absence de routes : 0% (bloqué)
- Bâtiment détérioré : -30%

#### 6.2.3 Formule de Production
```javascript
Production_Finale = Production_Base 
                    × (1 + Bonus_Niveau)
                    × (1 + Bonus_Bonheur)
                    × (1 + Bonus_Outils)
                    × (1 + Bonus_Recherche)
                    × Multiplicateur_Saison
                    × (1 - Malus_Fatigue)
```

### 6.3 Stockage & Gestion

#### 6.3.1 Capacités par Défaut
- **Bâtiment de production** : 100 unités (spécifique à sa ressource)
- **Entrepôt spécialisé** : 500 unités
- **Entrepôt général** : 200 unités (toutes ressources confondues)

#### 6.3.2 Overflow Management
Si stockage plein :
1. Alerte visuelle (icône rouge sur bâtiment)
2. Production continue MAIS ressources perdues (gaspillage)
3. Option : Vendre automatiquement l'excédent (à prix réduit)

#### 6.3.3 Détérioration
Certaines ressources se détériorent avec le temps :
- **Pain** : -5%/semaine si pas consommé
- **Poisson** : -10%/semaine
- Solution : Chambre Froide ralentit détérioration de 80%

---

## 7. SYSTÈME D'HORAIRES (MÉCANIQUE UNIQUE)

### 7.1 Philosophie

**Message central :** Un travailleur reposé est plus productif. Le jeu récompense l'équilibre.

### 7.2 Contraintes Légales In-Game

#### 7.2.1 Règles du Travail
- ⏰ **Maximum 7h/jour**
- 📅 **Maximum 35h/semaine** (lundi-vendredi)
- 🚫 **Aucun travail le weekend** (samedi-dimanche)
- 🌙 **Heures de sommeil** : 22h-8h (recommandé, pas obligatoire)

#### 7.2.2 Pénalités de Non-Respect
Si l'utilisateur programme >35h :
- Interface **bloque** l'ajout au-delà de 35h
- Message éducatif : *"Vos villageois ont besoin de repos pour être productifs ! 😊"*

Si tentative de travail weekend :
- Bouton grisé avec tooltip : *"Les weekends sont sacrés ici !"*

### 7.3 Interface de Planification

#### 7.3.1 Vue Hebdomadaire
```
┌────────────────────────────────────────────┐
│  PLANNING DE [NOM VILLAGEOIS]              │
│  Métier : Fermier | Niveau 3               │
├────────┬───────────────────────────────────┤
│ LUNDI  │ [08h-12h] Production ▼           │
│        │ [12h-13h] Pause                   │
│        │ [13h-17h] Production ▼           │
│        │ 17h-22h : Temps libre 🎨          │
├────────┼───────────────────────────────────┤
│ MARDI  │ [Idem] ou [Personnaliser...]      │
├────────┼───────────────────────────────────┤
│ ...    │                                   │
├────────┼───────────────────────────────────┤
│ SAMEDI │ 🚫 Repos - Activités sociales     │
│ DIMANCHE│ 🚫 Repos - Activités sociales    │
└────────┴───────────────────────────────────┘
Total : 28h/35h ✅
```

#### 7.3.2 Templates Pré-définis
Pour simplifier, l'utilisateur peut choisir :
- **Matinée** : 08h-12h (4h/jour, 20h/semaine)
- **Après-midi** : 13h-17h (4h/jour, 20h/semaine)
- **Journée Complète** : 08h-12h + 13h-17h (7h/jour, 35h/semaine)
- **Soirée** : 17h-20h (3h/jour, 15h/semaine)
- **Personnalisé** : Drag & drop des plages horaires

#### 7.3.3 Mode "Copier/Coller"
- Planifier un jour → Bouton "Appliquer à tous les jours de la semaine"
- Planifier un villageois → "Copier vers d'autres villageois"
- Synchronisation intelligente selon les métiers

### 7.4 Temps Libre & Activités Hors Travail

#### 7.4.1 Activités Automatiques (17h-22h en semaine)
Quand les villageois ne travaillent pas, ils peuvent :

**Option 1 : Repos à la Maison**
- +10 bonheur
- -20 fatigue
- Aucune ressource produite

**Option 2 : Activités Sociales (si bâtiment social existe)**
- À la **Taverne** : +15 bonheur, renforce relations
- Au **Parc** : +12 bonheur, -10 fatigue
- À la **Bibliothèque** : +5 XP, +8 bonheur

**Option 3 : Activités Inter-Villages (si route commerciale active)**
- Visite d'un villageois ami dans un autre village
- +10 bonheur des deux côtés
- +5 points de relation entre villages
- Chance de ramener une ressource rare

Le joueur peut **prioriser** une activité, sinon l'IA choisit selon les besoins du villageois.

#### 7.4.2 Weekend (Samedi-Dimanche)

**Interdictions :**
- ❌ Production bloquée (impossible d'assigner)
- ❌ Recherches ne progressent pas
- ❌ Construction bloquée (sauf cosmétique/décoration)

**Activités possibles :**
- **Événements Communautaires** (voir section 10)
- **Amélioration du Bonheur** : Toutes activités = ×2 efficacité
- **Exploration IRL** : Quêtes géolocalisées (voir section 11)
- **Gestion Passive** : Le joueur peut visiter son village, mais pas agir sur production

**Bonus Lundi Matin :**
Si les villageois ont bien profité du weekend :
- +30% production pendant 4h
- Message : *"Vos villageois reviennent reposés et motivés ! 💪"*

### 7.5 Système de Fatigue

#### 7.5.1 Accumulation
```javascript
Fatigue = (Heures_Travaillées × 2) - (Heures_Repos × 1.5)
```

**Exemple :**
- Lundi : 7h de travail → Fatigue +14
- Lundi soir : 3h de repos → Fatigue -4.5
- Fatigue nette fin lundi : +9.5%

#### 7.5.2 Effets
- Fatigue < 30% : Aucun malus
- Fatigue 30-60% : -10% production
- Fatigue 60-80% : -25% production, -10% bonheur
- Fatigue > 80% : -50% production, -30% bonheur, risque de maladie

#### 7.5.3 Récupération
- **Sommeil** : -15 fatigue/8h
- **Weekend** : -40 fatigue (automatique samedi-dimanche)
- **Vacances** (événement spécial) : Reset fatigue à 0%

### 7.6 Synchronisation Temps Réel

#### 7.6.1 Horloge du Jeu
- Le jeu utilise l'horloge **réelle** du device du joueur
- Si le joueur se connecte à 14h un mardi :
  - Calcul rétroactif : production depuis dernière connexion
  - Respect des horaires programmés
  - Accumulation ressources dans limites stockage

#### 7.6.2 Fuseaux Horaires
- Détection automatique du fuseau horaire
- Événements globaux s'adaptent (ex: "Samedi 15h" = 15h heure locale)

#### 7.6.3 Calcul Offline
```javascript
Temps_Écoulé = Temps_Actuel - Dernière_Connexion
Pour chaque Villageois :
  Pour chaque Heure dans Temps_Écoulé :
    Si Heure dans Planning ET Jour != Weekend :
      Production += Calcul_Production()
      Fatigue += 2
    Sinon si Heure = Repos :
      Fatigue -= 1.5
```

---

## 8. PROGRESSION & AMÉLIORATION

### 8.1 Système de Recherche

#### 8.1.1 Types de Recherches

**Technologies de Production (Tier 1)**
| Recherche | Coût | Temps | Effet |
|-----------|------|-------|-------|
| Agriculture I | 100 Bois, 100 Pierre | 1h | +10% production Blé |
| Sylviculture I | 100 Bois, 50 Pierre | 1h | +10% production Bois |
| Minage I | 100 Pierre, 50 Fer | 1h | +10% production Pierre |
| Efficacité I | 200 Bois, 200 Pierre | 2h | +5% toutes productions |

**Technologies de Construction (Tier 2)**
| Recherche | Coût | Temps | Unlock |
|-----------|------|-------|--------|
| Routes Pavées | 300 Pierre, 100 Fer | 3h | Route Pavée (1.5× vitesse) |
| Architecture Avancée | 500 Bois, 500 Pierre | 4h | Maison Confortable, Villa |
| Ingénierie | 800 Pierre, 400 Fer | 6h | Route Rapide, bâtiments Tier 3 |

**Technologies Sociales (Tier 3)**
| Recherche | Coût | Temps | Effet |
|-----------|------|-------|-------|
| Diplomatie | 500 Or | 5h | +1 route commerciale max |
| Culture | 300 Parchemins | 4h | +20% bonheur global |
| Économie | 1000 Or, 500 Pierre | 8h | -20% coûts construction |

**Technologies Légendaires (Tier 4)**
| Recherche | Coût | Temps | Effet |
|-----------|------|-------|-------|
| Automatisation | 10 Cristaux, 5000 Fer | 24h | Production automatique ×1.5 |
| Téléportation | 20 Cristaux, 10000 Or | 48h | Transport ressources instantané |

#### 8.1.2 Arbre de Recherche
- Certaines recherches nécessitent des prérequis
- Exemple : Agriculture II nécessite Agriculture I
- Visualisation sous forme d'arbre interactif

#### 8.1.3 Bonus de Recherche
- **Chercheurs assignés** : Chaque chercheur réduit le temps de 10%
- **Bibliothèque** : -20% temps supplémentaire
- **Événement "Eureka"** : Recherche en cours complétée instantanément (rare)

### 8.2 Amélioration des Bâtiments

#### 8.2.1 Système de Niveaux
Chaque bâtiment peut être amélioré sur place (sans démolir).

**Exemple : Champ de Blé**
```
Niveau 1 : Production 10 Blé/h, Capacité 100
  → Coût upgrade : 50 Bois, 50 Pierre
Niveau 2 : Production 15 Blé/h, Capacité 150
  → Coût upgrade : 100 Bois, 100 Pierre, 20 Fer
Niveau 3 : Production 25 Blé/h, Capacité 250
  → Coût upgrade : 200 Bois, 200 Pierre, 100 Fer
Niveau MAX (5) : Production 50 Blé/h, Capacité 500
```

#### 8.2.2 Améliorations Visuelles
- Niveau 1 : Petite cabane en bois
- Niveau 3 : Structure en pierre solide
- Niveau 5 : Bâtiment imposant avec détails dorés

### 8.3 Système de Quêtes

#### 8.3.1 Types de Quêtes

**Quêtes Principales (Storyline)**
| Nom | Objectif | Récompense |
|-----|----------|------------|
| Premiers Pas | Construire 5 bâtiments | 100 Bois, 1 Villageois |
| Commerce 101 | Établir 1 route commerciale | 200 Or, déblocage Marché |
| Prospérité | Atteindre 10 villageois heureux | Monument du Village |
| Expansion | Débloquer 3 carrés 16×16 | 1 Villageois Légendaire |

**Quêtes Quotidiennes** (renouvellement automatique)
- Produire 500 Blé → 50 Or
- Améliorer 2 bâtiments → 100 Pierre
- Recruter 1 villageois → 1 Étoile de Communauté

**Quêtes Hebdomadaires**
- Participer à 1 événement weekend → 500 Or + Cosmétique
- Établir 2 nouvelles routes commerciales → 5 Cristaux
- Atteindre 80% bonheur moyen → 10 Étoiles de Communauté

**Quêtes d'Événement** (limitées dans le temps)
- Spécifiques aux événements saisonniers
- Récompenses exclusives (skins, villageois uniques)

#### 8.3.2 Journal de Quêtes
- Interface dédiée : Onglet "Quêtes"
- Suivi de progression en temps réel
- Notifications push quand quête complétée
- Historique des quêtes terminées

### 8.4 Systèmes de Prestige (Optionnel - Post-Launch)

#### 8.4.1 Concept
Après avoir atteint un seuil (ex: 50 villageois, 20 carrés), le joueur peut "Prestige".

**Effet :**
- Recommencer avec 1 seul carré
- Garde : Le Maire (level), quelques recherches clés
- Perd : Tous bâtiments, ressources, villageois
- Gagne : **Étoile de Prestige** donnant +10% permanent à toutes productions

**Niveaux de Prestige :**
- Bronze (1ère fois) : +10%
- Argent (2ème) : +25% cumulé
- Or (3ème) : +50% cumulé
- Diamant (5ème+) : +100% cumulé + Badge exclusif

---

## 9. SYSTÈME SOCIAL & ROUTES COMMERCIALES

### 9.1 Connexion entre Villages

#### 9.1.1 Découverte de Villages
**Méthode 1 : Matchmaking Automatique**
- Le jeu propose des villages "compatibles" :
  - Même fuseau horaire (±2h)
  - Niveau similaire (±10 niveaux)
  - Langues communes
- Liste de 10 villages aléatoires renouvelée quotidiennement

**Méthode 2 : Code Ami**
- Chaque joueur a un code unique : `VILL-ABCD-1234`
- Partage sur réseaux sociaux, Discord, etc.
- Recherche directe par code

**Méthode 3 : Géolocalisation (Optionnelle)**
- Voir les villages à proximité (rayon configurable)
- Privacy-first : position approximative uniquement (ville, pas adresse)

#### 9.1.2 Profil de Village Public
Informations visibles par tous :
- Nom du village
- Niveau du Maire
- Nombre de villageois
- Spécialités (ressources produites en abondance)
- Classement amical (non-compétitif)
- Photo du village (screenshot)

### 9.2 Routes Commerciales

#### 9.2.1 Établissement d'une Route

**Processus :**
```
1. Joueur A envoie demande à Joueur B
   "Je propose : 100 Blé/jour contre 50 Pierre/jour"

2. Joueur B reçoit notification
   Options : Accepter / Refuser / Contre-offre

3. Si accepté :
   - Route créée automatiquement
   - Échange quotidien à 00h00 (heure locale du receveur)
   - Visualisation : Caravane virtuelle entre les villages

4. Chaque joueur peut annuler quand il veut (préavis 24h)
```

#### 9.2.2 Niveaux de Relation

**⭐ Connaissance** (0-100 points)
- 1 route commerciale active max
- Vitesse : Lente (ressources arrivent en 24h)
- Quantités limitées : Max 100 unités/jour

**⭐⭐ Ami** (101-500 points)
- 2 routes commerciales
- Vitesse : Normale (ressources arrivent en 12h)
- Max 500 unités/jour

**⭐⭐⭐ Allié** (501-2000 points)
- 3 routes commerciales
- Vitesse : Rapide (ressources arrivent en 6h)
- Max 2000 unités/jour

**⭐⭐⭐⭐ Partenaire** (2001+ points)
- Routes illimitées
- Vitesse : Instantanée
- Quantités illimitées
- **Bonus exclusif** : Partage de recherches (si l'un a débloqué une tech, l'autre aussi)

#### 9.2.3 Gain de Points de Relation
- Volume d'échanges cumulé : 1 point par 10 ressources échangées
- Participer ensemble à un événement weekend : +50 points
- Envoyer un "cadeau" (ressources sans contrepartie) : +20 points
- Visite de villageois inter-villages : +10 points

#### 9.2.4 Gestion des Routes
**Interface dédiée : "Routes Commerciales"**
```
┌─────────────────────────────────────────┐
│ MES ROUTES ACTIVES                      │
├─────────────────────────────────────────┤
│ Village de Marie (⭐⭐ Ami)              │
│ ├─ J'envoie : 100 Blé/jour              │
│ ├─ Je reçois : 50 Pierre/jour           │
│ ├─ Relation : 320/500 points            │
│ └─ [Modifier] [Annuler]                 │
├─────────────────────────────────────────┤
│ Village de Pierre (⭐⭐⭐ Allié)         │
│ ...                                     │
└─────────────────────────────────────────┘
[+ Nouvelle Route]
```

### 9.3 Systèmes Collaboratifs

#### 9.3.1 Guildes/Alliances (Post-Launch)
- Groupes de 10-50 joueurs
- Chat interne
- Objectifs d'alliance : "Produire 1 million de Pain collectivement"
- Bonus d'alliance : +5% production pour tous les membres

#### 9.3.2 Cartes Postales

**Concept :**
- Prendre un screenshot de ton village
- Ajouter un message personnalisé (max 200 caractères)
- Partager publiquement ou avec amis

**Récompenses :**
- Chaque "Like" reçu = +1 Étoile de Communauté
- Si >100 likes = Badge "Architecte Populaire"
- Top 10 cartes du mois = Récompense exclusive

**Galerie Publique :**
- Feed de cartes postales
- Filtres : Récent, Populaire, Amis
- Possibilité de "visiter" le village (lecture seule, durée 5 min)

#### 9.3.3 Dons & Entraide

**Système de Dons :**
- Un joueur peut envoyer des ressources gratuitement à un ami
- Limité à 1 don/jour/ami (anti-abus)
- Le receveur gagne les ressources + message personnalisé
- Le donneur gagne +5 Points de Réputation

**Demandes d'Aide :**
- "J'ai besoin de 200 Fer pour terminer une construction"
- Ami peut contribuer partiellement
- Jusqu'à 5 amis peuvent contribuer
- Tous gagnent des Points de Réputation

---

## 10. ÉVÉNEMENTS & SAISONS

### 10.1 Saisons In-Game

#### 10.1.1 Cycle Saisonnier
Chaque saison dure **1 mois réel**.

**🌸 Printemps** (Mars, Avril, Mai)
- Effets :
  - Production agricole : +50%
  - Production bois : +20%
  - Événement spécial : "Festival des Fleurs"
- Esthétique : Verts clairs, fleurs, oiseaux

**☀️ Été** (Juin, Juillet, Août)
- Effets :
  - Toutes productions : +20%
  - Consommation d'eau : ×2
  - Événement spécial : "Grande Fête du Village"
- Esthétique : Jaunes chauds, ciel bleu éclatant

**🍂 Automne** (Septembre, Octobre, Novembre)
- Effets :
  - Récoltes bonus : +30% toutes ressources primaires
  - Préparation hiver : stockage ×1.5
  - Événement spécial : "Marché aux Récoltes"
- Esthétique : Oranges, rouges, feuilles qui tombent

**❄️ Hiver** (Décembre, Janvier, Février)
- Effets :
  - Production générale : -20%
  - Recherche : +50% (plus de temps en intérieur)
  - Consommation Pain : ×1.5 (besoin de calories)
  - Événement spécial : "Fête des Lumières"
- Esthétique : Blancs, bleus froids, neige

#### 10.1.2 Transitions
- Les 3 derniers jours du mois = transition visuelle progressive
- Annonce in-game 7 jours avant : "L'Hiver approche ! Préparez vos stocks."

### 10.2 Événements du Weekend

#### 10.2.1 Samedi : Événements Communautaires

**Format Récurrent : "Le Grand Marché"** (Chaque Samedi 14h-18h heure locale)

**Activités :**
1. **Stand de Vente Flash**
   - Ressources rares en vente à -50%
   - Stock limité, premier arrivé premier servi
   - Crée un sentiment d'urgence léger (mais pas toxique)

2. **Compétitions Amicales par Équipes**
   - Exemple : "Quelle équipe transporte le plus de ressources en 2h ?"
   - Teams de 4-6 villages aléatoires
   - Classement en direct
   - Récompenses : Cosmétiques exclusifs (pas de pay-to-win)

3. **Banquet Collaboratif**
   - Objectif global : "Tous les joueurs contribuent pour atteindre 10 millions de Pain"
   - Barre de progression visible en temps réel
   - Paliers : 25%, 50%, 75%, 100%
   - Récompenses crescendos :
     - 25% : 100 Or pour tous
     - 50% : +10% production semaine suivante
     - 75% : 5 Cristaux pour tous
     - 100% : Villageois Légendaire + Badge exclusif

#### 10.2.2 Dimanche : Connexion IRL

**Rotation Mensuelle** (Un format différent chaque dimanche)

**Dimanche 1 : Géolocalisation Douce**
- Le jeu détecte ta ville (avec permission)
- Objectif par quartier virtuel :
  - "Tous les joueurs de Bordeaux-Centre contribuent à construire les Quais virtuels"
  - Barre de progression collective locale
- Récompense : Badge régional + boost local pour toute la communauté

**Dimanche 2 : Chasse aux QR Codes**
- Des commerces partenaires placent des QR codes physiques en boutique
- Scanner = Ressources rares + Badge "Explorateur Niveau X"
- Encourage à sortir et découvrir sa ville
- Sécurité : QR codes validés par toi, pas générés par n'importe qui

**Dimanche 3 : Défi Photo**
- Mission : "Prenez une photo d'un marché/parc/monument dans votre ville"
- Upload dans le jeu (modération automatique + manuelle)
- Galerie communautaire avec votes
- Top 10 : Récompenses (Étoiles de Communauté, cosmétiques)
- Célèbre la diversité géographique des joueurs

**Dimanche 4 : Pause Numérique Récompensée**
- Le jeu détecte si tu ne te connectes PAS le dimanche
- Lundi matin : Notification
  - *"Nous espérons que vous avez passé un excellent weekend ! Voici un bonus pour avoir pris soin de vous ❤️"*
  - Bonus : +50% production pendant 4h + 10 Étoiles
- **Philosophie** : Récompenser activement la déconnexion

### 10.3 Événements Saisonniers Majeurs

#### 10.3.1 Printemps : "Festival des Fleurs" (1 semaine)
- Décoration du village avec fleurs (cosmétique gratuit)
- Quête : Planter 1000 fleurs collectivement
- Récompense : Villageois "Le Jardinier" (production agricole +30%)
- Mini-jeu : Création de bouquets (puzzle match-3 simple)

#### 10.3.2 Été : "Grande Fête du Village" (1 semaine)
- Tous les bâtiments sociaux donnent +50% bonheur
- Compétition amicale : Village le plus heureux
- Récompense : Skin exclusif "Guirlandes Lumineuses"
- Concert virtuel (stream d'un artiste indé ?)

#### 10.3.3 Automne : "Marché aux Récoltes" (1 semaine)
- Toutes les ressources primaires valent ×2 en échanges
- Enchères de ressources rares
- Quête : Remplir un "Corne d'Abondance" géante (objectif collectif)
- Récompense : +20% stockage permanent

#### 10.3.4 Hiver : "Fête des Lumières" (2 semaines incluant Nouvel An)
- Le village s'illumine automatiquement (esthétique)
- Calendrier de l'Avent : 1 cadeau/jour (ressources, cosmétiques)
- Quête : Fabriquer 10000 cadeaux collectivement
- Événement spécial 31 déc : Feu d'artifice virtuel synchronisé à minuit heure locale

### 10.4 Événements Dynamiques Aléatoires

#### 10.4.1 Événements Positifs
- **Voyageur Mystérieux** (1x/semaine, 30 min)
  - Apparaît aléatoirement dans ton village
  - Propose un échange unique : 10 Cristaux contre 100 Bois
  - OU offre un villageois rare gratuitement

- **Pluie de Ressources** (rare, 5 min)
  - Des ressources "tombent du ciel"
  - Le joueur doit cliquer pour collecter (mini-jeu)
  - Max 500 ressources collectables

- **Inspiration Collective** (1x/mois)
  - Toutes les recherches en cours : -50% temps restant
  - Durée : 1h

#### 10.4.2 Événements Neutres (Narratifs)
- "Un villageois a trouvé une vieille carte au trésor !" → Mini-quête
- "Deux villageois se sont mariés !" → +20 bonheur global pendant 1 jour
- "Un festival improvisé a lieu !" → Cosmétique temporaire

#### 10.4.3 Pas d'Événements Négatifs Punitifs
**Important :** Pas de catastrophes (incendies, inondations) car l'objectif est un jeu apaisant, pas stressant.

---

## 11. SYSTÈME PUBLICITAIRE LOCAL

### 11.1 Philosophie & Éthique

#### 11.1.1 Principes Fondamentaux
- ✅ **Opt-in** : Le joueur choisit activement quelle pub afficher
- ✅ **Gagnant-Gagnant** : Joueur gagne réductions IRL, commerçant gagne visibilité
- ✅ **Non-intrusif** : Pub intégrée visuellement au décor du jeu
- ✅ **Local-first** : Focus sur commerces de proximité, pas grandes chaînes
- ✅ **Privacy** : Données anonymisées, RGPD compliant
- ❌ **Pas de pub auto-play** : Jamais de vidéo/son automatique
- ❌ **Pas de tracking agressif** : Uniquement localisation ville (optionnelle)

### 11.2 Intégration In-Game

#### 11.2.1 Emplacements Publicitaires

**Bâtiment Obligatoire : Place du Village**
- 1 par carré 16×16
- Gratuite à construire (donnée au début)
- Contient 1 **Panneau d'Affichage Communal**
- Visuel : Petit panneau en bois style médiéval
- La pub apparaît comme une affiche parmi d'autres décorations

**Bâtiments Optionnels avec Slots Pub :**
| Bâtiment | Slots Pub | Contexte |
|----------|-----------|----------|
| **Taverne** | 1 | Menu du jour = pub restaurant local |
| **Marché Couvert** | 2 | Étals = pubs boutiques locales |
| **Bibliothèque** | 1 | Affiche culturelle = pub librairie/musée |

**Limite Totale :**
- Max 4-5 slots pub actifs par village (éviter saturation)
- Le joueur peut laisser des slots vides sans pénalité

#### 11.2.2 Design des Publicités

**Format Uniforme :**
- **Style** : Illustration minimaliste, pas de photo réaliste
- **Couleurs** : S'harmonisent avec la palette du jeu
- **Contenu** : Logo simplifié + nom commerce + catégorie
- **Pas de texte promotionnel agressif** : Juste "Boulangerie Dupont"

**Exemple Visuel :**
```
┌─────────────────┐
│   🥖            │ (Icône stylisée)
│                 │
│  BOULANGERIE    │
│    DUPONT       │
│                 │
│  Bordeaux Centre│
└─────────────────┘
```

**Validation Artistique :**
- Toutes les pubs sont validées par toi (ou un graphiste)
- Refus si : trop criard, hors charte graphique, contenu inapproprié

### 11.3 Cartes de Réduction

#### 11.3.1 Système de Génération

**Processus :**
```
1. Joueur choisit une pub à afficher (ex: Boulangerie Dupont)
2. La pub s'affiche dans son village
3. Compteur démarre : 0h/168h (7 jours)
4. Le compteur progresse UNIQUEMENT quand le jeu est ouvert
   (OU 50% temps réel + 50% temps jeu ouvert, à décider)
5. À 168h → Notification : "Carte Bronze générée !"
6. Le joueur peut la récupérer dans son "Portefeuille"
```

#### 11.3.2 Paliers de Cartes

| Niveau | Temps Requis | Réduction | Utilisations | Expiration |
|--------|--------------|-----------|--------------|------------|
| 🥉 **Bronze** | 7 jours (168h) | 5% | 1× | 30 jours |
| 🥈 **Argent** | 14 jours (336h) | 10% | 1× | 60 jours |
| 🥇 **Or** | 30 jours (720h) | 15% + cadeau | 1× | 90 jours |
| 💎 **Diamant** | 90 jours (2160h) | 20% + surprise | 3× | 180 jours |

**Notes :**
- Le joueur peut générer plusieurs cartes pour le même commerce (relancer le compteur)
- Changer de pub avant fin du compteur = perte de progression (message d'avertissement)

#### 11.3.3 Design des Cartes

**Format Digital (dans l'app) :**
```
┌───────────────────────────────────┐
│  🏘️ VILLAGE IDLE                  │
│                                   │
│  🥇 CARTE OR                      │
│                                   │
│  [LOGO BOULANGERIE DUPONT]        │
│  Boulangerie Dupont               │
│  15 Rue Sainte-Catherine          │
│  33000 Bordeaux                   │
│                                   │
│  💰 -15% sur votre achat          │
│  🎁 + 1 croissant offert          │
│                                   │
│  [QR CODE UNIQUE]                 │
│                                   │
│  Valable jusqu'au : 31/03/2026    │
│  Code: VILL-ABCD-1234-XYZ         │
│                                   │
│  Merci de soutenirles commerces locaux! │
└───────────────────────────────────┘
```

**Couleurs par Niveau :**
- Bronze : #CD7F32 (marron-orange)
- Argent : #C0C0C0 (gris argenté)
- Or : #FFD700 (jaune doré)
- Diamant : #B9F2FF (bleu clair brillant)

**Option d'Export :**
- Télécharger en PNG (Apple Wallet / Google Pay compatible)
- Partager par email/SMS
- Imprimer (PDF généré)

#### 11.3.4 Utilisation & Validation

**Côté Joueur :**
1. Se rend chez le commerçant IRL
2. Au moment de payer, montre la carte (app ouverte)
3. Commerçant scanne le QR code avec son app

**Côté Commerçant :**
1. App dédiée (webapp simple) ou intégration POS
2. Scan du QR code
3. Vérification automatique :
   - ✅ Carte valide et non expirée
   - ✅ Non déjà utilisée (si usage unique)
   - ✅ Correspond bien à ce commerce
   - ✅ Horodatage de l'utilisation
4. Affichage : **"✅ Réduction validée : -15% + 1 croissant offert"**
5. Le commerçant applique la réduction manuellement

**Post-Utilisation :**
- Le joueur reçoit une notification : *"Merci d'avoir visité Boulangerie Dupont !"*
- +10 Points de Réputation
- La carte passe en statut "Utilisée" et reste dans l'historique
- Invitation à laisser un avis (optionnel, non obligatoire)

#### 11.3.5 Sécurité & Anti-Fraude

**Cryptographie :**
```javascript
QR Code contient :
- ID Joueur (hashé)
- ID Commerce
- Niveau de carte
- Timestamp de génération
- Signature cryptographique (HMAC-SHA256)
```

**Protections :**
- Chaque QR code est **unique** et **non-réutilisable**
- Impossible de partager entre joueurs (lié à l'ID)
- Détection de patterns suspects :
  - Même carte scannée 10× en 1h → Alerte
  - Commerçant scannant ses propres cartes → Ban
- Rate limiting : Max 5 validations/jour par commerçant (sauf événements)

**En Cas de Fraude Détectée :**
- Suspension temporaire du compte
- Investigation manuelle
- Ban définitif si fraude avérée

### 11.4 Système de Géolocalisation

#### 11.4.1 Détection de Zone

**Lors du Premier Lancement :**
```
┌─────────────────────────────────────┐
│  📍 Localisation                    │
│                                     │
│  Pour vous proposer des commerces   │
│  partenaires près de chez vous,     │
│  Village Idle souhaite connaître    │
│  votre ville.                       │
│                                     │
│  ✅ Accepter (ville uniquement)     │
│  ❌ Refuser (pas de pubs locales)   │
│                                     │
│  Vous pourrez changer cet avis      │
│  à tout moment dans Paramètres.     │
└─────────────────────────────────────┘
```

**Niveau de Précision :**
- **Ville uniquement** (ex: "Bordeaux")
- **PAS d'adresse exacte** (privacy-first)
- Stockage : Code postal + nom ville
- Aucune transmission GPS continue

#### 11.4.2 Catalogue de Commerces

**Interface "Commerces Partenaires" :**
```
┌─────────────────────────────────────┐
│  🏪 COMMERCES À BORDEAUX            │
├─────────────────────────────────────┤
│  Filtres : [Tous] [Restos] [Shops]  │
│  Tri : [Distance] [Popularité]      │
├─────────────────────────────────────┤
│  🥖 Boulangerie Dupont              │
│  ⭐⭐⭐⭐⭐ (4.8/5 - 234 avis)         │
│  📍 ~500m • Alimentation            │
│  💰 Jusqu'à -15% + cadeau           │
│  👥 143 joueurs affichent           │
│  [Afficher dans mon village]        │
├─────────────────────────────────────┤
│  ☕ Café des Arts                   │
│  ⭐⭐⭐⭐ (4.2/5 - 89 avis)            │
│  📍 ~1.2km • Restauration           │
│  💰 Jusqu'à -10%                    │
│  👥 67 joueurs affichent            │
│  [Afficher dans mon village]        │
└─────────────────────────────────────┘
```

**Informations Affichées :**
- Nom & catégorie du commerce
- Distance approximative (rayon 500m, 1km, 5km, +10km)
- Note moyenne (si système d'avis activé)
- Réductions proposées par niveau
- Nombre de joueurs affichant actuellement (preuve sociale)
- Preview du design de la carte

#### 11.4.3 Mode "Exploration IRL"

**Chasse aux QR Codes Physiques :**
1. Certains commerces partenaires reçoivent un **QR Code physique officiel**
2. Ils l'affichent en vitrine ou au comptoir
3. Le joueur le scanne avec l'app (scanner intégré)
4. Validation : QR authentique + géolocalisation cohérente (le joueur doit être à proximité)
5. Récompenses immédiates :
   - Carte Bronze instantanée (pas d'attente 7 jours)
   - +50 Points de Réputation
   - Badge "Explorateur de Bordeaux" (cumul de 10 scans)
   - 100 Or + 5 Cristaux (in-game)

**Sécurité :**
- QR codes officiels signés cryptographiquement
- Géofencing : Scan valide seulement si GPS à <100m du commerce
- Cooldown : 1 scan/commerce/semaine (éviter l'abus)

### 11.5 Dashboard Commerçant

#### 11.5.1 Inscription

**Processus d'Onboarding :**
```
1. Formulaire en ligne (5 min) :
   - Nom du commerce
   - Catégorie (Alimentation, Mode, Services, Loisirs...)
   - Adresse complète
   - SIRET (validation légale)
   - Contact (email, téléphone)
   
2. Upload d'éléments visuels :
   - Logo (PNG, max 2MB)
   - Photo façade (optionnel)
   - Description courte (200 caractères)

3. Configuration des offres :
   - Bronze : ___ % de réduction
   - Argent : ___ % de réduction
   - Or : ___ % + cadeau (préciser)
   - Diamant : ___ % + surprise (préciser)

4. Validation par l'équipe Village Idle (24-48h)
   - Vérification SIRET
   - Qualité visuelle
   - Pertinence des offres

5. Activation & Formation :
   - Accès au dashboard
   - QR Code physique envoyé par courrier
   - Tutoriel vidéo (5 min)
```

#### 11.5.2 Interface Dashboard

**Vue Principale :**
```
┌─────────────────────────────────────────┐
│  📊 DASHBOARD - Boulangerie Dupont      │
├─────────────────────────────────────────┤
│  STATISTIQUES DU MOIS                   │
│                                         │
│  👁️ Affichages actifs : 143            │
│  📈 Évolution : +23 vs mois dernier     │
│                                         │
│  🎫 Cartes générées : 87                │
│     Bronze: 45 | Argent: 28 | Or: 14   │
│                                         │
│  ✅ Cartes utilisées : 34 (39% taux)    │
│     Revenus estimés : ~850€             │
│                                         │
│  ⭐ Note moyenne : 4.8/5 (12 avis)      │
│                                         │
│  📍 Zone de chalandise :                │
│     [Carte avec points de joueurs]      │
├─────────────────────────────────────────┤
│  ACTIONS RAPIDES                        │
│  [Modifier mes offres]                  │
│  [Télécharger rapport mensuel]          │
│  [Gérer mon abonnement]                 │
└─────────────────────────────────────────┘
```

**Section Analytics Avancés (Plan Pro) :**
- Graphique évolution affichages sur 12 mois
- Démographie anonymisée (tranches d'âge, zones géo)
- Heures de pointe d'utilisation
- Comparaison avec commerces similaires

#### 11.5.3 App de Validation Mobile

**Webapp Simple (scan.villageidle.com) :**
```
┌─────────────────────────────────────┐
│  🏘️ Village Idle - Scanner         │
│                                     │
│  [████████████] (Zone scan QR)      │
│                                     │
│  Pointez la caméra sur le QR code   │
│  de la carte du client.             │
│                                     │
│  ────────────────────────────────   │
│  Dernières validations :            │
│  • 14:23 - Carte Or (-15%)          │
│  • 13:45 - Carte Argent (-10%)      │
│  • 12:10 - Carte Bronze (-5%)       │
└─────────────────────────────────────┘
```

**Post-Scan :**
```
┌─────────────────────────────────────┐
│  ✅ CARTE VALIDÉE                   │
│                                     │
│  Client : #V****3492                │
│  Niveau : 🥇 Carte Or               │
│                                     │
│  RÉDUCTION À APPLIQUER :            │
│  -15% sur le montant total          │
│  + 1 croissant offert               │
│                                     │
│  [Confirmer] [Annuler]              │
└─────────────────────────────────────┘
```

### 11.6 Modèle Économique

#### 11.6.1 Tarification Commerçants

**Formule Hybride (Recommandée) :**
```
Abonnement Mensuel : 29€/mois
  ├─ Jusqu'à 200 affichages actifs
  ├─ Génération cartes illimitée
  ├─ Dashboard analytics basique
  └─ Support email

+ Commission au Résultat : 0,50€ par carte utilisée
  └─ Facturé mensuellement
```

**Plans Alternatifs :**

| Plan | Prix/Mois | Affichages Max | Commission/Carte | Analytics | Support |
|------|-----------|----------------|------------------|-----------|---------|
| **Starter** | 19€ | 100 | 0,75€ | Basique | Email |
| **Standard** | 29€ | 200 | 0,50€ | Basique | Email |
| **Pro** | 69€ | Illimité | 0,30€ | Avancé | Prioritaire |
| **Premium** | 149€ | Illimité | 0,20€ | Avancé + BI | Dédié |

**Options À la Carte :**
- QR Code physique supplémentaire : +10€ (one-time)
- Mise en avant catalogue : +20€/mois (apparaît en premier)
- Événement sponsorisé : Sur devis

#### 11.6.2 Revenus Projetés (Hypothèses)

**Scénario Conservateur (6 mois post-launch) :**
```
Joueurs actifs : 1000
Commerçants partenaires : 30

Revenus Commerçants :
  30 × 29€/mois (abonnements) = 870€/mois
  + 200 cartes utilisées × 0,50€ = 100€/mois
  = 970€/mois

Revenus Joueurs (optionnel) :
  50 joueurs × 2,99€ (cosmétiques) = 150€/mois (one-time)

TOTAL : ~1 120€/mois
```

**Scénario Optimiste (12 mois post-launch) :**
```
Joueurs actifs : 5000
Commerçants partenaires : 100

Revenus Commerçants :
  70 × 29€ + 20 × 69€ + 10 × 149€ = 4 900€/mois
  + 1500 cartes × 0,50€ = 750€/mois
  = 5 650€/mois

Revenus Joueurs :
  200 × 2,99€/mois (cosmétiques récurrents) = 600€/mois

TOTAL : ~6 250€/mois (~75k€/an)
```

**Scalabilité :**
- Si expansion à 10 villes : ×10 revenus potentiels
- Partenariats avec CCI, mairies : subventions possibles
- Événements sponsorisés par grandes marques locales : +10-50k€/an

#### 11.6.3 Coûts Opérationnels Estimés

**Développement Initial :**
- Si solo : Temps (non monétisable directement)
- Si équipe : 50-100k€ (dev, design, infra)

**Coûts Mensuels Récurrents :**
```
Hébergement (Firebase/AWS) : 50-200€/mois
CDN (images, assets) : 20-50€/mois
Domaines, SSL : 10€/mois
Support client (à mi-temps) : 1000€/mois
Marketing local : 500-1000€/mois
Légal, compta : 200€/mois
──────────────────────────────────
TOTAL : ~2 000-3 000€/mois
```

**Seuil de Rentabilité :**
- Avec ~50 commerçants + 2000 joueurs actifs
- Soit ~6-9 mois post-launch (estimation réaliste)

### 11.7 Aspects Légaux & Conformité

#### 11.7.1 RGPD (Protection des Données)

**Données Collectées :**

**Côté Joueurs :**
- Email (si inscription compte)
- Ville (si géolocalisation acceptée)
- Historique de cartes générées/utilisées
- Statistiques de jeu anonymisées

**Côté Commerçants :**
- Informations entreprise (SIRET, adresse)
- Statistiques agrégées des affichages
- Pas d'accès aux données personnelles des joueurs

**Droits Garantis :**
- ✅ Droit d'accès (export données)
- ✅ Droit de rectification
- ✅ Droit à l'effacement (suppression compte)
- ✅ Droit à la portabilité
- ✅ Droit d'opposition (opt-out géolocalisation)

**Stockage :**
- Serveurs en UE (conformité RGPD)
- Chiffrement bout-en-bout pour données sensibles
- Rétention : 2 ans après dernière activité puis suppression auto

**Politique de Confidentialité :**
- Rédigée en langage clair (pas que du jargon juridique)
- Accessible depuis l'app + site web
- Mise à jour = notification obligatoire

#### 11.7.2 Régulation Publicitaire

**À Vérifier avec Avocat :**
- Conformité loi "Sapin II" (transparence publicité)
- Régulation ARPP (Autorité de Régulation Professionnelle de la Publicité)
- Taxe sur publicité numérique (si applicable)

**Mentions Obligatoires :**
- Dans l'app : "Publicité" ou "Partenaire" à côté des pubs
- CGU claires : "Village Idle est un intermédiaire, les offres sont gérées par les commerçants"
- Disclaimer : Responsabilité commerçant en cas de non-respect offre

#### 11.7.3 Contrat Commerçant

**Clauses Clés :**
1. **Obligations Commerçant :**
   - Honorer les réductions affichées
   - Valider les cartes de bonne foi
   - Informations exactes (adresse, horaires)
   - Respecter délais de paiement

2. **Obligations Village Idle :**
   - Fournir statistiques fiables
   - Support technique
   - Protection données RGPD
   - Modération contenus

3. **Résiliation :**
   - Préavis 30 jours (bilatéral)
   - Remboursement prorata si résiliation anticipée
   - Cartes déjà générées restent valides jusqu'à expiration

4. **Responsabilité :**
   - Village Idle : intermédiaire technique uniquement
   - Commerçant : responsable de l'offre commerciale
   - Clause de non-responsabilité en cas de litige client/commerçant

**Template Contrat :**
- Rédigé par avocat spécialisé
- Version standard + annexes personnalisables
- Signature électronique (DocuSign, HelloSign)

#### 11.7.4 Modération & Contenus Inappropriés

**Critères de Refus d'un Commerce :**
- ❌ Tabac, vapotage
- ❌ Alcool (débat : accepter bars/caves à vin ?)
- ❌ Armes, jeux d'argent
- ❌ Contenus sexuels/adultes
- ❌ Médicaments sans ordonnance
- ❌ Pyramide de Ponzi, MLM agressifs

**Process de Validation :**
1. Vérification SIRET (entreprise légale)
2. Check réputation en ligne (Google reviews, etc.)
3. Validation visuelle (logo, photos décentes)
4. Validation offres (réalistes, pas trompeuses)
5. Décision sous 48h max

**Signalement par Joueurs :**
- Bouton "Signaler ce commerce" dans l'app
- Raisons : Offre non honorée, fermeture définitive, contenu inapproprié
- Investigation manuelle sous 48h
- Sanction : Avertissement → Suspension → Ban définitif

---

## 12. INTERFACE UTILISATEUR

### 12.1 Architecture de Navigation

#### 12.1.1 Écrans Principaux

**1. Vue Village (Écran Principal)**
- Vue isométrique/top-down du village
- Zoom & Pan (pinch, drag)
- Bâtiments cliquables → Menu contextuel
- Villageois animés se déplaçant
- Indicateurs en overlay (bonheur, ressources, alertes)

**2. Menu Construction**
- Grid d'icônes par catégorie
- Preview fantôme avant placement
- Coûts & prérequis affichés en temps réel
- Bouton "Annuler" permanent

**3. Gestion des Villageois**
- Liste ou grid de tous les villageois
- Tri par : Métier, Niveau, Bonheur, Fatigue
- Fiche détaillée par villageois (stats, traits, historique)
- Interface de planning horaires

**4. Ressources & Stockage**
- Vue globale : toutes les ressources en stock
- Capacités actuelles vs max
- Graphique production/consommation (7 derniers jours)
- Alertes si stockage critique

**5. Recherche & Technologies**
- Arbre de recherche interactif
- Recherches en cours (barre de progression)
- Recherches disponibles vs bloquées (grayed out)

**6. Social**
- Onglet "Routes Commerciales" (actives, demandes)
- Onglet "Amis" (liste, recherche, code ami)
- Onglet "Cartes Postales" (feed communautaire)
- Onglet "Événements" (planning, participations)

**7. Commerces Locaux**
- Catalogue des commerces partenaires
- Mes pubs actives (avec compteurs)
- Portefeuille de cartes (générées, utilisées, expirées)

**8. Quêtes & Objectifs**
- Quête principale (storyline)
- Quotidiennes, hebdomadaires
- Événementielles
- Historique des complétées

**9. Paramètres**
- Compte (email, mot de passe)
- Notifications (push, email)
- Géolocalisation (on/off)
- Audio/Musique
- Langue
- Aide & Support

#### 12.1.2 Menu de Navigation

**Bottom Tab Bar (Mobile) :**
```
┌─────────────────────────────────────┐
│                                     │
│      [Zone de jeu principale]       │
│                                     │
├─────────────────────────────────────┤
│ [🏘️]  [👥]  [🔬]  [🤝]  [⚙️]      │
│ Village Gens  Tech  Social Params   │
└─────────────────────────────────────┘
```

**Sidebar (Desktop) :**
```
┌──────┬─────────────────────────────┐
│ 🏘️  │                             │
│ 👥   │   Zone de jeu principale    │
│ 🔬   │                             │
│ 🤝   │                             │
│ 🏪   │                             │
│ 📜   │                             │
│ ⚙️   │                             │
└──────┴─────────────────────────────┘
```

### 12.2 Design System

#### 12.2.1 Typographie

**Fontes :**
- **Titres** : "Quicksand" ou "Comfortaa" (rounded, friendly)
- **Corps de texte** : "Inter" ou "Open Sans" (lisible)
- **Mono** : "JetBrains Mono" (pour codes, stats)

**Tailles (Mobile) :**
- H1 : 28px (titres principaux)
- H2 : 22px (sections)
- H3 : 18px (sous-sections)
- Body : 16px (texte courant)
- Small : 14px (métadonnées)
- Tiny : 12px (labels)

#### 12.2.2 Palette de Couleurs

**Couleurs Principales (Mode Clair) :**
```css
--primary: #4A90E2 (bleu doux)
--primary-dark: #2E5C8A
--primary-light: #A8D0F5

--secondary: #7ED321 (vert nature)
--secondary-dark: #5A9918
--secondary-light: #B8E986

--accent: #F5A623 (orange chaleureux)
--accent-dark: #C17F16
--accent-light: #FFD280

--background: #F9FAFB (blanc cassé)
--surface: #FFFFFF
--border: #E5E7EB (gris très clair)

--text-primary: #1F2937 (presque noir)
--text-secondary: #6B7280 (gris moyen)
--text-disabled: #D1D5DB

--success: #10B981 (vert)
--warning: #F59E0B (orange)
--error: #EF4444 (rouge)
--info: #3B82F6 (bleu)
```

**Mode Sombre (Optionnel) :**
```css
--background: #1F2937
--surface: #374151
--text-primary: #F9FAFB
...
```

#### 12.2.3 Composants Réutilisables

**Boutons :**
```
Primary : Fond bleu, texte blanc, border-radius 8px
Secondary : Fond transparent, border bleu, texte bleu
Tertiary : Texte bleu uniquement, pas de fond ni border
Disabled : Gris, non-cliquable
```

**Cards :**
```css
.card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
```

**Input Fields :**
```css
.input {
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 16px;
}
.input:focus {
  border-color: #4A90E2;
  outline: none;
  box-shadow: 0 0 0 3px rgba(74,144,226,0.1);
}
```

**Tooltips :**
- Apparaissent au hover (desktop) ou long-press (mobile)
- Fond noir semi-transparent
- Texte blanc, max 200 caractères

**Modals :**
- Overlay semi-transparent (backdrop blur)
- Contenu centré, max-width 600px
- Bouton X en haut à droite
- Animation slide-up (mobile) ou fade-in (desktop)

### 12.3 UX Patterns

#### 12.3.1 Onboarding (Premier Lancement)

**Étape 1 : Bienvenue**
```
Écran splash avec logo + animation
"Bienvenue dans Village Idle !"
[Commencer]
```

**Étape 2 : Création du Maire**
```
"Qui êtes-vous ?"
- Choisir un nom
- Choisir une apparence (4-6 options simples)
[Suivant]
```

**Étape 3 : Tutorial Interactif**
```
"Construisons votre premier bâtiment !"
→ Highlight bouton Construction
→ Joueur doit cliquer
→ "Choisissez un Champ de Blé"
→ Placement guidé
→ "Félicitations ! Votre premier villageois va produire du Blé."
```

**Étape 4 : Premier Villageois**
```
"Rencontrez Jean, votre premier villageois !"
→ Animation d'arrivée
→ "Programmez ses horaires de travail"
→ Template pré-rempli proposé (08h-12h, 13h-17h)
[Valider]
```

**Étape 5 : Objectif Initial**
```
"Votre première quête !"
- Produire 100 Blé
- Construire un entrepôt
- Recruter un 2ème villageois
[C'est parti !]
```

**Skip Tutorial :**
- Bouton "Passer" discret (pas trop visible)
- Confirmation : "Êtes-vous sûr ? Le tutorial ne prend que 3 minutes."

#### 12.3.2 Feedback & Micro-interactions

**Feedback Visuel :**
- Ressource produite → Particule colorée monte du bâtiment
- Bâtiment construit → Animation "pop" + confettis
- Level up villageois → Étoiles dorées + son joyeux
- Carte générée → Notification avec animation slide-in

**Feedback Haptique (Mobile) :**
- Placement bâtiment : Vibration légère
- Quête complétée : Vibration double
- Erreur : Vibration courte saccadée

**Loading States :**
- Skeleton screens (pas de spinners infinis)
- Messages d'encouragement : "Chargement de votre magnifique village..."
- Progression bar pour longs chargements (>2s)

#### 12.3.3 Gestion des Erreurs

**Messages d'Erreur Friendly :**
```
❌ "Ressources insuffisantes"
→ "Il vous manque 50 Bois. Continuez à produire !"

❌ "Limite atteinte"
→ "Vous avez atteint la limite de 35h/semaine. 
    Vos villageois ont besoin de repos ! 😊"

❌ "Connexion perdue"
→ "Impossible de se connecter au serveur. 
    Votre progression est sauvegardée, réessayez dans un instant."
```

**Retry Mechanisms :**
- Bouton "Réessayer" sur erreurs réseau
- Auto-retry en background (3 tentatives max)
- Mode offline partiel : jeu continue, sync dès reconnexion

#### 12.3.4 Accessibility

**Contraste :**
- Respect WCAG 2.1 AA minimum
- Mode daltonien : marqueurs de forme en plus de couleur

**Taille de Texte :**
- Ajustable dans Paramètres (Small, Normal, Large)
- UI s'adapte dynamiquement

**Screen Readers :**
- Labels ARIA sur tous les éléments interactifs
- Descriptions alternatives pour images/icônes

**Navigation Clavier (Desktop) :**
- Tab order logique
- Raccourcis : Espace = Pause, Esc = Fermer modal

---

## 13. MONÉTISATION

### 13.1 Modèle Économique Global

**Principe :** Free-to-Play éthique, pas de pay-to-win.

### 13.2 Sources de Revenus

#### 13.2.1 Commerçants Locaux (Principal)
- Abonnements mensuels : 19-149€/mois
- Commission par carte utilisée : 0,20-0,75€
- **Estimé :** 70-80% des revenus totaux

#### 13.2.2 Joueurs - Cosmétiques (Secondaire)
**Shop In-Game :**
- Skins de villageois : 1,99€
- Décorations exclusives : 0,99-2,99€
- Thèmes saisonniers : 4,99€
- Packs de cosmétiques : 9,99€

**Pas de Pay-to-Win :**
- ❌ Pas d'achat de ressources avec argent réel
- ❌ Pas d'accélération de production payante
- ❌ Pas de "gems" premium pour débloquer bâtiments
- ✅ Uniquement cosmétique pur

**Battle Pass Saisonnier (Optionnel) :**
```
Pass Gratuit :
- 10 niveaux
- Récompenses basiques (ressources, cosmétiques communs)

Pass Premium (4,99€/saison = 3 mois) :
- 30 niveaux
- Cosmétiques exclusifs
- Villageois skin unique
- Badge de saison
- +10% Points de Réputation
```

**Progression Pass :**
- XP gagné via : Connexion quotidienne, quêtes, événements
- Pas de grind excessif : 1h/jour suffit pour compléter

#### 13.2.3 Publicités Opt-In (Tertiaire)

**Principe :** Le joueur choisit de regarder une pub pour un bonus.

**Format "Rewarded Ads" :**
```
"Regarder une courte vidéo (30s) pour gagner :"
- 100 Ressources aléatoires
- +1h de boost production (+50%)
- 1 Étoile de Communauté

Limite : 3 vidéos/jour max
```

**Implémentation Éthique :**
- Jamais obligatoire
- Pas de pub intrusive (popup, interstitial)
- Option "Ne plus me proposer" disponible
- Respect du temps du joueur

**Revenus Estimés :**
- eCPM : 5-10€ pour 1000 impressions
- Si 1000 joueurs actifs × 1 pub/jour = 30€/mois
- **Marginal** mais complément intéressant

#### 13.2.4 Événements Sponsorisés (Futur)

**Partenariats avec Marques Locales :**
- Exemple : "Foire aux Vins de Bordeaux" (événement réel) sponsor d'un événement in-game
- Logo discret, quête thématique
- Récompenses IRL (invitations, goodies)

**Tarification :**
- Événement one-shot : 5 000-20 000€
- Package annuel (4 événements) : 50 000€
- Dépend de la taille de la communauté

### 13.3 Prix & Packages

#### 13.3.1 Cosmétiques (Exemples)

| Item | Prix | Description |
|------|------|-------------|
| Skin "Villageois Steampunk" | 1,99€ | Engrenages, lunettes |
| Pack "4 Saisons" (décos) | 4,99€ | Décorations thématiques |
| Thème "Village Enneigé" | 2,99€ | Neige permanente |
| Bannière Personnalisée | 0,99€ | Drapeau village custom |
| Pack "Starter Déco" | 9,99€ | 20 items déco variés |

#### 13.3.2 Battle Pass

| Niveau | Gratuit | Premium (4,99€) |
|--------|---------|-----------------|
| 1 | 50 Bois | 50 Bois + Skin "Chapeau" |
| 5 | 100 Pierre | 100 Pierre + Déco "Fontaine" |
| 10 | Badge Saison | Badge + Skin Villageois unique |
| 15 | - | 5 Cristaux |
| 20 | - | Thème exclusif "Aurores Boréales" |
| 30 | - | Villageois Légendaire + 1000 Or |

#### 13.3.3 Bundles Spéciaux

**Bundle "Supporter" (9,99€ one-time) :**
- Enlève les pubs opt-in définitivement
- 5 cosmétiques exclusifs
- Badge "Mécène"
- +10% Points de Réputation à vie
- Message : "Merci de soutenir Village Idle !"

**Bundle "Expansion Rapide" (14,99€) :**
- Déblocage immédiat de 2 carrés 16×16
- 5000 de chaque ressource primaire
- 3 Cristaux
- **Note :** Optionnel, pas nécessaire, juste pour impatients

### 13.4 Anti-Whale / Équilibrage

**Limites Volontaires :**
- Plafond de dépenses : 50€/mois suggéré
- Au-delà, message : "Vous avez déjà beaucoup soutenu le jeu ce mois-ci. Merci ! 💚"
- Pas de pression pour dépenser

**Transparence :**
- "Ce jeu est gratuit grâce aux commerces locaux et aux cosmétiques optionnels."
- Pas de loot boxes
- Pas de monnaie premium confuse (gems, crystals premium...)

---

## 14. DIRECTION ARTISTIQUE

### 14.1 Style Visuel

#### 14.1.1 Références
- **Stardew Valley** : Pixel art chaleureux
- **Animal Crossing** : Douceur, couleurs pastel
- **Monument Valley** : Géométrie élégante
- **Alto's Adventure** : Minimalisme apaisant

#### 14.1.2 Choix Artistique Final

**Option A : Pixel Art (Recommandé)**
- 16×16 ou 32×32 pixels par tile
- Palette 32 couleurs max
- Animations simples (4-8 frames)
- Nostalgique, intemporel, léger (poids fichiers)

**Option B : Flat Design Vectoriel**
- Formes géométriques simples
- Aplats de couleur sans texture
- Scalable (adapté mobile + desktop)
- Moderne, épuré

**Mon Conseil :** **Pixel Art** pour le côté chaleureux et cozy.

### 14.2 Assets Principaux

#### 14.2.1 Bâtiments

**Design :**
- Vue isométrique légère (pseudo-3D)
- Proportions mignonnes (chibi-style)
- Différenciation claire par couleur + forme
- 3-5 frames d'animation (fumée cheminée, eau qui coule...)

**Exemples :**
- **Champ de Blé** : Carré vert avec épis dorés, épouvantail
- **Forêt** : 3-4 arbres stylisés, tons verts/marrons
- **Mine** : Entrée de caverne, rails, chariot
- **Boulangerie** : Façade brique, cheminée, logo pain

#### 14.2.2 Villageois

**Design :**
- Style chibi : grosse tête, petit corps (ratio 1:1 ou 1:1.5)
- Pas de détails du visage (juste des points/traits simples)
- Couleurs vives pour les vêtements (différenciation)
- Animations : Marche (4 frames), Travail (2 frames), Repos (statique)

**Exemple Fermier :**
```
Frame 1: Debout, bras baissés
Frame 2: Bras levés avec houe
Frame 3: Bras baissés (coup de houe)
Frame 4: Retour position initiale
```

#### 14.2.3 UI Elements

**Icônes de Ressources :**
- 32×32px minimum
- Contour noir 1-2px (lisibilité)
- Couleur identifiable :
  - Bois : Marron
  - Pierre : Gris
  - Blé : Jaune doré
  - Eau : Bleu clair
  - Fer : Gris métallique

**Boutons & Menus :**
- Coins arrondis (8-12px radius)
- Ombres portées légères
- Couleurs douces (pas de néons agressifs)

**Particules :**
- Étoiles : Jaune/Or (level up, succès)
- Cœurs : Rose/Rouge (bonheur)
- Pièces : Jaune brillant (gain d'or)
- Feuilles : Vert (nature, croissance)

### 14.3 Animations & Effets

#### 14.3.1 Animations In-Game

**Villageois :**
- Marche : Loop 4 frames, 200ms/frame
- Travail : Loop 2-4 frames selon métier
- Repos : Légère respiration (2 frames, lent)
- Sommeil : Z qui montent (particules)

**Bâtiments :**
- Fumée cheminée : 3 frames qui montent
- Roue de moulin : Rotation continue
- Eau de puits : Ondulations
- Forge : Étincelles occasionnelles

**Environnement :**
- Nuages qui défilent lentement
- Oiseaux qui volent (occasionnel)
- Feuilles qui tombent en automne
- Neige qui tombe en hiver

#### 14.3.2 Transitions

**Entre écrans :**
- Fade (500ms) pour changements majeurs
- Slide (300ms) pour navigation latérale
- Pas de transitions brusques (jarring)

**Modals :**
- Backdrop fade-in (200ms)
- Contenu slide-up (300ms, ease-out)
- Fermeture : Inverse

### 14.4 Audio Design

#### 14.4.1 Musique

**Style :** Lo-fi / Acoustic / Ambient

**Pistes par Contexte :**
- **Menu principal** : Calme, piano + guitare acoustique (2-3 min loop)
- **Village jour** : Joyeuse, flûte + ukulélé (4 min loop)
- **Village soir** : Apaisante, violon doux (3 min loop)
- **Événements** : Plus rythmée, festive (2 min loop)

**Volume :**
- Musique : -20dB par défaut
- Possibilité de désactiver complètement
- Fade-out/in lors des transitions

#### 14.4.2 Sound Effects (SFX)

**Catégories :**

**UI :**
- Clic bouton : "Pop" doux
- Ouverture menu : "Swoosh" léger
- Erreur : "Buzz" court (pas agressif)
- Succès : "Ding" cristallin

**Gameplay :**
- Construction : "Tap tap" marteau
- Récolte : "Cling" métallique
- Production ressource : Son spécifique par type
  - Bois : "Chop"
  - Pierre : "Crack"
  - Blé : "Rustle"
- Level up : Fanfare courte (1s)

**Ambiance :**
- Oiseaux (jour)
- Grillons (soir)
- Vent léger (permanent, subtil)

**Volume :**
- SFX : -15dB par défaut
- Option "Réduire SFX" pour joueurs sensibles

#### 14.4.3 Sources Audio

**Options :**
- **Gratuit** : Freesound.org, OpenGameArt.org
- **Payant** : Epidemic Sound, Artlist (licences)
- **Custom** : Commissionner un compositeur (500-2000€ pour 5-10 pistes)

---

## 15. ARCHITECTURE TECHNIQUE

### 15.1 Stack Technologique

#### 15.1.1 Frontend

**Framework : React** (avec TypeScript)
- **Pourquoi :** Mature, grande communauté, bon écosystème
- **Alternatives :** Vue.js, Svelte

**Rendering Engine :**
- **Option A : PixiJS** (WebGL, performant pour 2D)
- **Option B : Phaser** (game engine complet)
- **Option C : Canvas natif** (plus de contrôle, plus de travail)
- **Recommandé :** PixiJS pour équilibre performance/simplicité

**State Management :**
- **Zustand** (léger) ou **Redux Toolkit** (plus robuste)
- Pour gérer : Village state, Villageois, Ressources, UI

**Routing :**
- **React Router** (navigation entre écrans)

**Styling :**
- **Tailwind CSS** (utility-first) pour UI
- **Styled-components** pour composants custom

#### 15.1.2 Backend

**Option A : Firebase (Recommandé pour MVP)**
- **Firestore** : Base de données NoSQL temps réel
- **Authentication** : Email, Google, anonyme
- **Cloud Functions** : Logique serveur (validation cartes, calculs offline)
- **Storage** : Images (cartes postales, avatars)
- **Hosting** : PWA déployée facilement

**Avantages :**
- ✅ Rapide à setup
- ✅ Scalabilité automatique
- ✅ Coûts bas au début
- ✅ SDK bien documenté

**Inconvénients :**
- ❌ Vendor lock-in (Google)
- ❌ Coûts peuvent exploser si mal optimisé

**Option B : Supabase (Alternative open-source)**
- PostgreSQL (relationnel, plus flexible)
- Auth intégré
- Realtime subscriptions
- Self-hostable si besoin

**Option C : Backend Custom (Node.js + PostgreSQL)**
- Contrôle total
- Plus de travail initial
- Recommandé si tu vises 100k+ joueurs

**Mon Conseil :** **Firebase pour MVP**, migration vers custom si succès.

#### 15.1.3 Infrastructure

**Hébergement Frontend :**
- **Vercel** ou **Netlify** (déploiement continu, CDN intégré)
- Gratuit pour petits projets, ~20€/mois en croissance

**CDN Assets (images, audio) :**
- **Cloudflare** (gratuit jusqu'à 100GB/mois)
- Ou Cloudinary pour images dynamiques

**Monitoring & Analytics :**
- **Sentry** (error tracking)
- **Mixpanel** ou **Amplitude** (analytics comportementales)
- **Google Analytics** (trafic web)

**CI/CD :**
- **GitHub Actions** (gratuit pour projets publics)
- Pipeline : Test → Build → Deploy auto

### 15.2 Architecture Données

#### 15.2.1 Collections Firestore (Exemple)

**Users**
```javascript
{
  uid: "abc123",
  email: "player@example.com",
  displayName: "Jean",
  city: "Bordeaux", // optionnel
  createdAt: timestamp,
  lastLoginAt: timestamp,
  preferences: {
    soundEnabled: true,
    musicEnabled: true,
    notificationsEnabled: true
  }
}
```

**Villages**
```javascript
{
  villageId: "village_abc123",
  ownerId: "abc123",
  name: "Village de Jean",
  level: 5,
  reputation: 1250,
  
  grid: {
    size: 16,
    expansions: ["north", "east"], // carrés débloqués
    tiles: {
      "0-0": { type: "building", buildingId: "farm_1" },
      "0-1": { type: "road" },
      "1-0": { type: "empty" },
      // ... (sérialisé efficacement)
    }
  },
  
  resources: {
    wood: 5000,
    stone: 3000,
    wheat: 1200,
    // ...
  },
  
  research: {
    completed: ["agriculture_1", "roads_1"],
    inProgress: {
      researchId: "agriculture_2",
      startedAt: timestamp,
      estimatedEnd: timestamp
    }
  },
  
  createdAt: timestamp,
  updatedAt: timestamp
}
```

**Villagers**
```javascript
{
  villagerId: "villager_xyz",
  villageId: "village_abc123",
  name: "Marie",
  job: "farmer",
  level: 3,
  xp: 2500,
  
  traits: ["hardworking", "cheerful"],
  
  stats: {
    happiness: 85,
    fatigue: 20,
    productivity: 120 // %
  },
  
  schedule: {
    monday: [
      { start: "08:00", end: "12:00", activity: "work" },
      { start: "12:00", end: "13:00", activity: "break" },
      { start: "13:00", end: "17:00", activity: "work" }
    ],
    // ... autres jours
  },
  
  assignedBuilding: "farm_1",
  createdAt: timestamp
}
```

**Buildings**
```javascript
{
  buildingId: "farm_1",
  villageId: "village_abc123",
  type: "wheat_farm",
  level: 2,
  
  position: { x: 0, y: 0 },
  
  production: {
    resource: "wheat",
    baseRate: 10, // unités/heure
    currentRate: 15, // avec bonus
    storage: 85, // actuel
    capacity: 150 // max
  },
  
  upgrades: ["irrigation", "scarecrow"],
  
  lastProductionTick: timestamp,
  createdAt: timestamp
}
```

**TradeRoutes**
```javascript
{
  routeId: "route_123",
  village1Id: "village_abc",
  village2Id: "village_def",
  
  status: "active", // active, pending, cancelled
  
  terms: {
    village1Gives: { resource: "wheat", amount: 100 },
    village2Gives: { resource: "stone", amount: 50 },
    frequency: "daily"
  },
  
  relationshipPoints: 450,
  relationshipLevel: 2, // Ami
  
  lastExchangeAt: timestamp,
  nextExchangeAt: timestamp,
  createdAt: timestamp
}
```

**Merchants** (Commerces locaux)
```javascript
{
  merchantId: "merchant_789",
  name: "Boulangerie Dupont",
  category: "food",
  
  address: {
    street: "15 Rue Sainte-Catherine",
    city: "Bordeaux",
    postalCode: "33000",
    coordinates: { lat: 44.8378, lon: -0.5792 }
  },
  
  offers: {
    bronze: { discount: 5, description: "5% de réduction" },
    silver: { discount: 10, description: "10% de réduction" },
    gold: { discount: 15, description: "15% + 1 croissant" },
    diamond: { discount: 20, description: "20% + surprise" }
  },
  
  media: {
    logo: "url_logo",
    banner: "url_banner"
  },
  
  stats: {
    activeDisplays: 143,
    cardsGenerated: 87,
    cardsUsed: 34
  },
  
  subscription: {
    plan: "standard",
    status: "active",
    nextBillingDate: timestamp
  },
  
  verified: true,
  createdAt: timestamp
}
```

**DiscountCards**
```javascript
{
  cardId: "card_abc",
  userId: "abc123",
  merchantId: "merchant_789",
  
  level: "gold", // bronze, silver, gold, diamond
  discount: 15,
  
  generatedAt: timestamp,
  expiresAt: timestamp,
  usedAt: timestamp, // null si pas utilisée
  
  qrCode: "encrypted_unique_code",
  status: "active" // active, used, expired
}
```

#### 15.2.2 Indexation & Queries

**Index Firestore nécessaires :**
- `villages` : `ownerId` (trouver village d'un user)
- `villagers` : `villageId` (tous les villageois d'un village)
- `buildings` : `villageId` (tous les bâtiments)
- `tradeRoutes` : `village1Id`, `village2Id` (routes d'un village)
- `merchants` : `city`, `category` (recherche commerces)
- `discountCards` : `userId`, `status` (cartes actives d'un user)

#### 15.2.3 Sécurité (Firestore Rules)

**Exemple de règles :**
```javascript
// Villages : lecture par owner, écriture par owner uniquement
match /villages/{villageId} {
  allow read: if request.auth.uid == resource.data.ownerId;
  allow write: if request.auth.uid == resource.data.ownerId;
}

// Villagers : idem
match /villagers/{villagerId} {
  allow read: if request.auth.uid == 
    get(/databases/$(database)/documents/villages/$(resource.data.villageId)).data.ownerId;
  allow write: if request.auth.uid == 
    get(/databases/$(database)/documents/villages/$(resource.data.villageId)).data.ownerId;
}

// Merchants : lecture publique, écriture admin seule
match /merchants/{merchantId} {
  allow read: if true;
  allow write: if request.auth.token.admin == true;
}

// DiscountCards : lecture par owner, création par Cloud Function
match /discountCards/{cardId} {
  allow read: if request.auth.uid == resource.data.userId;
  allow create: if false; // Seulement via Cloud Function
  allow update: if false; // Seulement via Cloud Function (validation)
}
```

### 15.3 Logique Métier Critique

#### 15.3.1 Calcul de Production Offline

**Cloud Function : `calculateOfflineProduction`**

Appelée lors de la reconnexion du joueur.

```typescript
export const calculateOfflineProduction = functions.https.onCall(
  async (data, context) => {
    const userId = context.auth?.uid;
    if (!userId) throw new Error("Unauthorized");
    
    const village = await getVillageByUserId(userId);
    const villagers = await getVillagersByVillageId(village.id);
    const buildings = await getBuildingsByVillageId(village.id);
    
    const lastLoginAt = village.lastLoginAt;
    const now = Date.now();
    const elapsedMs = now - lastLoginAt;
    
    let productionLog = {};
    
    for (const villager of villagers) {
      const schedule = villager.schedule;
      const building = buildings.find(b => b.id === villager.assignedBuilding);
      
      if (!building) continue;
      
      // Calculer heures travaillées pendant elapsed
      const workedHours = calculateWorkedHours(schedule, lastLoginAt, now);
      
      // Appliquer multiplicateurs
      const baseRate = building.production.baseRate;
      const multiplier = getProductionMultiplier(villager, building);
      
      const produced = workedHours * baseRate * multiplier;
      
      // Cap à la capacité de stockage
      const maxStorage = building.production.capacity;
      const actualProduced = Math.min(produced, maxStorage - building.production.storage);
      
      building.production.storage += actualProduced;
      productionLog[building.type] = (productionLog[building.type] || 0) + actualProduced;
    }
    
    // Mettre à jour la DB
    await updateBuildingsProduction(buildings);
    await updateVillageLastLogin(village.id, now);
    
    return { productionLog, elapsedMs };
  }
);
```

#### 15.3.2 Validation de Carte de Réduction

**Cloud Function : `validateDiscountCard`**

Appelée par l'app commerçant lors du scan QR.

```typescript
export const validateDiscountCard = functions.https.onCall(
  async (data, context) => {
    const { cardId, qrCode, merchantId } = data;
    const merchantUid = context.auth?.uid;
    
    // Vérifier que le commerçant est authentifié
    if (!merchantUid) throw new Error("Unauthorized");
    
    // Vérifier que le commerçant correspond à merchantId
    const merchant = await getMerchant(merchantId);
    if (merchant.ownerUid !== merchantUid) throw new Error("Forbidden");
    
    // Récupérer la carte
    const card = await getCard(cardId);
    
    // Vérifications
    if (card.status !== "active") {
      throw new Error("Card already used or expired");
    }
    
    if (card.merchantId !== merchantId) {
      throw new Error("Card not valid for this merchant");
    }
    
    if (Date.now() > card.expiresAt) {
      throw new Error("Card expired");
    }
    
    // Vérifier signature QR code
    const expectedQrCode = generateQrCode(card);
    if (qrCode !== expectedQrCode) {
      throw new Error("Invalid QR code");
    }
    
    // Tout est bon → Marquer comme utilisée
    await updateCard(cardId, {
      status: "used",
      usedAt: Date.now()
    });
    
    // Notifier le joueur
    await sendNotificationToUser(card.userId, {
      title: "Carte utilisée !",
      body: `Merci d'avoir visité ${merchant.name} !`
    });
    
    // Logger pour analytics commerçant
    await logCardUsage(cardId, merchantId);
    
    return {
      success: true,
      discount: card.discount,
      level: card.level
    };
  }
);
```

#### 15.3.3 Génération de Carte

**Cloud Function : `generateDiscountCard`**

Déclenchée automatiquement (cron job quotidien) pour checker les compteurs.

```typescript
export const checkCardGeneration = functions.pubsub
  .schedule("every 1 hours")
  .onRun(async (context) => {
    // Récupérer tous les joueurs avec pubs actives
    const activeDisplays = await getActiveAdDisplays();
    
    for (const display of activeDisplays) {
      const { userId, merchantId, displayedSince } = display;
      
      const elapsedHours = (Date.now() - displayedSince) / (1000 * 60 * 60);
      
      // Vérifier paliers
      let cardLevel = null;
      if (elapsedHours >= 2160) cardLevel = "diamond"; // 90 jours
      else if (elapsedHours >= 720) cardLevel = "gold"; // 30 jours
      else if (elapsedHours >= 336) cardLevel = "silver"; // 14 jours
      else if (elapsedHours >= 168) cardLevel = "bronze"; // 7 jours
      
      if (cardLevel && !display.cardGenerated) {
        // Générer la carte
        const card = await createCard({
          userId,
          merchantId,
          level: cardLevel,
          discount: getDiscountForLevel(cardLevel),
          expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000) // +30 jours
        });
        
        // Notifier le joueur
        await sendNotificationToUser(userId, {
          title: "Nouvelle carte disponible !",
          body: `Votre carte ${cardLevel} est prête !`
        });
        
        // Marquer comme générée
        await updateDisplay(display.id, { cardGenerated: true });
      }
    }
  });
```

### 15.4 Optimisations Performances

#### 15.4.1 Frontend

**Lazy Loading :**
- Charger les écrans à la demande (React.lazy)
- Assets (images, audio) chargés progressivement

**Memoization :**
- React.memo sur composants lourds
- useMemo pour calculs coûteux

**Virtual Scrolling :**
- Pour listes longues (ex: 100+ villageois)
- Librairie : `react-window`

**Throttle/Debounce :**
- Input search : debounce 300ms
- Scroll events : throttle 100ms

#### 15.4.2 Backend

**Caching :**
- Commerces locaux : cache 1h (peu changeants)
- Villages publics : cache 5min
- Stats globales : cache 15min

**Pagination :**
- Routes commerciales : 20/page
- Cartes postales : 50/scroll infini

**Batch Reads :**
- Récupérer tous les villageois d'un village en 1 query
- Éviter N+1 queries

#### 15.4.3 Assets

**Images :**
- Format : WebP (fallback PNG)
- Compression : TinyPNG, ImageOptim
- Sprites : Combiner petites icônes en sprite sheet

**Audio :**
- Format : OGG (fallback MP3)
- Bitrate : 128kbps (suffisant pour SFX)
- Musique : streaming si >2MB

---

## 16. ROADMAP DE DÉVELOPPEMENT

### 16.1 Phase 0 : Pré-Développement (2-4 semaines)

**Objectifs :**
- Finaliser game design
- Valider stack technique
- Créer maquettes UI/UX

**Tâches :**
- [x] Brainstorming concept ✅ (FAIT via cette conversation)
- [ ] Créer maquettes Figma (toutes vues principales)
- [ ] Choisir style artistique final (pixel art vs flat)
- [ ] Valider stack : React + Firebase + PixiJS
- [ ] Setup repo GitHub + CI/CD
- [ ] Créer backlog détaillé (tickets Trello/Notion)

### 16.2 Phase 1 : MVP Core (8-12 semaines)

**Objectif :** Jeu jouable de base, sans features sociales ni pubs.

#### Sprint 1-2 : Foundation (2 semaines)
- [ ] Setup projet React + TypeScript
- [ ] Intégration PixiJS (renderer de base)
- [ ] Système de grille 16×16 fonctionnel
- [ ] Placement/suppression bâtiments simples
- [ ] Connexion Firebase (auth email + anonyme)
- [ ] Sauvegarde/chargement état village

#### Sprint 3-4 : Gameplay Core (2 semaines)
- [ ] 5 bâtiments de production (Champ, Forêt, Mine, Puits, Boulangerie)
- [ ] Système de ressources (production, stockage)
- [ ] 1er villageois (Le Maire)
- [ ] Recrutement basique (construction Cabane = +1 villageois)
- [ ] Assignation villageois → bâtiment

#### Sprint 5-6 : Horaires & Temps (2 semaines)
- [ ] Interface de planning hebdomadaire
- [ ] Calcul production en fonction horaires
- [ ] Système de fatigue & bonheur
- [ ] Calcul offline production (Cloud Function)
- [ ] Synchronisation temps réel avec horloge device
- [ ] Blocage weekend (production désactivée)

#### Sprint 7-8 : Progression (2 semaines)
- [ ] Système de niveaux villageois (XP)
- [ ] Laboratoire + 5 recherches de base
- [ ] Amélioration bâtiments (3 niveaux)
- [ ] Expansion village (déblocage 2ème carré 16×16)
- [ ] Système de quêtes (3 quêtes principales)

#### Sprint 9-10 : Polish MVP (2 semaines)
- [ ] UI/UX complète (tous les écrans)
- [ ] Animations de base (villageois, bâtiments)
- [ ] SFX + 2 musiques (jour/nuit)
- [ ] Tutorial onboarding (5 étapes)
- [ ] Tests utilisateurs internes (5-10 testeurs)

**Livrable :** Jeu jouable en solo, loop de gameplay fonctionnel.

### 16.3 Phase 2 : Social & Événements (6-8 semaines)

#### Sprint 11-12 : Routes Commerciales (2 semaines)
- [ ] Système de découverte villages (matchmaking)
- [ ] Interface création route commerciale
- [ ] Échanges automatiques quotidiens
- [ ] Système de niveaux de relation (4 niveaux)
- [ ] Notifications échanges

#### Sprint 13-14 : Événements Weekend (2 semaines)
- [ ] Infrastructure événements (déclenchement automatique)
- [ ] Événement Samedi : Le Grand Banquet (objectif collectif)
- [ ] Événement Dimanche : Pause Numérique récompensée
- [ ] Système de récompenses événements
- [ ] Leaderboard amical (non-compétitif)

#### Sprint 15-16 : Cartes Postales & Communauté (2 semaines)
- [ ] Système de screenshot village
- [ ] Upload + galerie publique
- [ ] Système de likes & commentaires
- [ ] Visite de villages (lecture seule, 5 min)
- [ ] Badges sociaux

**Livrable :** Dimension sociale complète, événements actifs.

### 16.4 Phase 3 : Système Publicitaire (6-8 semaines)

#### Sprint 17-18 : Infrastructure Commerces (2 semaines)
- [ ] Dashboard commerçant (webapp séparée)
- [ ] Inscription commerçant + validation manuelle
- [ ] Collection Firestore `merchants`
- [ ] API publique catalogue commerces
- [ ] Intégration géolocalisation (détection ville)

#### Sprint 19-20 : Pubs In-Game (2 semaines)
- [ ] Bâtiment "Place du Village" avec slot pub
- [ ] Interface sélection commerce à afficher
- [ ] Système de compteur temps d'affichage
- [ ] Intégration visuelle pubs dans le jeu (design)
- [ ] Rotation des pubs si joueur change

#### Sprint 21-22 : Cartes de Réduction (2 semaines)
- [ ] Génération automatique cartes (4 niveaux)
- [ ] Portefeuille de cartes (UI joueur)
- [ ] QR code cryptographique unique
- [ ] Cloud Function validation carte
- [ ] App commerçant : scanner QR
- [ ] Notifications utilisation carte

#### Sprint 23 : Chasse aux QR IRL (1 semaine)
- [ ] Génération QR physiques pour commerces
- [ ] Scanner intégré app joueur
- [ ] Validation géofencing (GPS)
- [ ] Récompenses instantanées

**Livrable :** Système pub fonctionnel, prêt pour beta commerces.

### 16.5 Phase 4 : Beta Fermée (4 semaines)

#### Sprint 24-25 : Recrutement & Tests (2 semaines)
- [ ] Landing page + formulaire inscription beta
- [ ] Recrutement 5-10 commerces pilotes (Bordeaux)
- [ ] Recrutement 100 joueurs beta (local)
- [ ] Onboarding assisté (support humain)
- [ ] Collecte feedback intensif (interviews, surveys)

#### Sprint 26-27 : Itérations (2 semaines)
- [ ] Corrections bugs critiques
- [ ] Ajustements équilibrage (production, coûts)
- [ ] Amélioration UX selon retours
- [ ] Optimisation performances
- [ ] Préparation marketing lancement

**Livrable :** Version stable, validée par vrais utilisateurs.

### 16.6 Phase 5 : Lancement Public (2 semaines)

#### Sprint 28 : Lancement Soft (1 semaine)
- [ ] Ouverture inscription publique (Bordeaux uniquement)
- [ ] Campagne marketing locale :
  - [ ] Posts réseaux sociaux (Instagram, Facebook groupes locaux)
  - [ ] Flyers dans commerces partenaires
  - [ ] Article blog/presse locale
- [ ] Support réactif (réponse <24h)
- [ ] Monitoring intensif (Sentry, Analytics)

#### Sprint 29 : Stabilisation (1 semaine)
- [ ] Hotfixes critiques
- [ ] Scaling infrastructure si besoin
- [ ] Communication transparente avec communauté
- [ ] Premières stats publiques (X joueurs, Y commerces)

**Livrable :** Jeu public, stable, croissance organique lancée.

### 16.7 Phase 6 : Post-Launch (Continu)

#### Mois 1-3 : Consolidation
- **Nouvelles Features :**
  - [ ] 10 nouveaux bâtiments
  - [ ] 5 villageois légendaires
  - [ ] Système de saisons complet (4 saisons)
  - [ ] 2 nouveaux événements weekend

- **Expansion Géographique :**
  - [ ] Ouverture 2-3 villes voisines (Toulouse, Montpellier...)
  - [ ] Adaptation contenu local (commerces par ville)

- **Monétisation :**
  - [ ] Shop cosmétiques (20 items initiaux)
  - [ ] Battle Pass Saison 1
  - [ ] Pubs opt-in (rewarded ads)

#### Mois 4-6 : Croissance
- **Social Avancé :**
  - [ ] Guildes/Alliances (groupes de 10-50 joueurs)
  - [ ] Chat in-game (filtré/modéré)
  - [ ] Événements collaboratifs inter-alliances

- **Gamification Profonde :**
  - [ ] 50+ succès/badges
  - [ ] Système de prestige (recommencer avec bonus)
  - [ ] Classement amical par ville

- **Contenu :**
  - [ ] 20+ quêtes narratives
  - [ ] 5 villageois légendaires supplémentaires
  - [ ] Mode "Défi hebdomadaire" (contraintes spéciales)

#### Mois 7-12 : Maturité
- **Expansion Nationale :**
  - [ ] Lancement dans 20+ villes françaises
  - [ ] Partenariats CCI, mairies
  - [ ] Événements sponsorisés (grandes marques locales)

- **Mobile Natif :**
  - [ ] Version iOS (App Store)
  - [ ] Version Android (Google Play)
  - [ ] Sync cloud Web ↔ Mobile

- **Internationalisation :**
  - [ ] Support multilingue (EN, ES, DE)
  - [ ] Expansion Belgique, Suisse, Canada francophone

---

## 17. OUTILS RECOMMANDÉS POUR ORGANISER TOUT ÇA

### 17.1 Documentation & Wiki

**Option 1 : Notion (Recommandé)**
- ✅ **Gratuit** jusqu'à 1000 blocs (largement suffisant pour début)
- ✅ **Wiki structuré** : Pages imbriquées, table des matières auto
- ✅ **Bases de données** : Pour tracker features, bugs, commerces
- ✅ **Templates** : Réutilisables (ex: fiche bâtiment, fiche villageois)
- ✅ **Collaboration** : Inviter futurs co-équipiers facilement
- ✅ **Embeds** : Figma, images, vidéos

**Structure Notion Suggérée :**
```
📚 Village Idle Wiki
├── 🎮 Game Design
│   ├── Vue d'Ensemble
│   ├── Mécaniques Core
│   │   ├── Système de Grille
│   │   ├── Villageois & Horaires
│   │   ├── Ressources & Production
│   │   └── Progression
│   ├── Systèmes Sociaux
│   ├── Système Publicitaire
│   └── Événements & Saisons
│
├── 🎨 Direction Artistique
│   ├── Style Visuel
│   ├── Palette de Couleurs
│   ├── Assets List (Database)
│   └── Audio Design
│
├── 💻 Architecture Technique
│   ├── Stack
│   ├── Structure Données
│   ├── Cloud Functions
│   └── Sécurité
│
├── 📋 Backlog & Roadmap
│   ├── Roadmap (Timeline view)
│   ├── Features (Database : Status, Priority, Sprint)
│   ├── Bugs (Database : Severity, Assignee)
│   └── Idées Futures (Icebox)
│
├── 📊 Analytics & Métriques
│   ├── KPIs à Tracker
│   ├── Rapports Hebdomadaires
│   └── Feedback Utilisateurs
│
├── 🤝 Partenaires Commerces
│   ├── Liste Commerces (Database)
│   ├── Contrats & Accords
│   └── Support Commerçants (FAQ)
│
└── 📝 Ressources
    ├── Inspirations (Images, Jeux similaires)
    ├── Tutoriels Techniques
    └── Contacts & Réseaux
```

**Templates Notion Utiles :**
- **Fiche Bâtiment** : Nom, Type, Coût, Production, Unlock, Image
- **Fiche Villageois** : Métier, Stats, Traits, Conditions Recrutement
- **User Story** : En tant que [rôle], je veux [action], afin de [bénéfice]
- **Bug Report** : Description, Steps to Reproduce, Expected, Actual, Severity

**Option 2 : Obsidian**
- ✅ **Gratuit** complet
- ✅ **Markdown pur** (portable, versionnable Git)
- ✅ **Graph view** : Visualiser liens entre notes
- ✅ **Offline-first** : Tout stocké localement
- ❌ Collaboration plus complexe (sync via Git)

**Option 3 : GitBook**
- ✅ **Public ou privé**
- ✅ **Très beau rendu** (style documentation professionnelle)
- ✅ **Git-based** (versionning natif)
- ❌ Gratuit limité (5 spaces)

**Mon Conseil :** **Notion** pour la flexibilité et facilité collaboration future.

### 17.2 Gestion de Projet / Backlog

**Option 1 : Trello (Simple)**
- ✅ **Gratuit** pour usage basique
- ✅ **Kanban visuel** : To Do / In Progress / Done
- ✅ **Facile** à prendre en main (5 min)
- ✅ **Power-Ups** : Calendrier, votes, custom fields
- ❌ Limité pour projets très complexes

**Structure Trello Suggérée :**
```
Boards :
- 📋 Backlog Principal
  - Colonnes : Icebox | To Do | In Progress | Review | Done
- 🚀 Sprint Actuel
  - Colonnes : Sprint Goals | Doing | Blocked | Done
- 🐛 Bugs & Issues
  - Colonnes : Reported | Investigating | Fixing | Resolved
```

**Option 2 : Linear (Moderne)**
- ✅ **Gratuit** pour petites équipes
- ✅ **Super rapide** (raccourcis clavier)
- ✅ **Cycles/Sprints** intégrés
- ✅ **Git integration** (lier issues aux commits)
- ✅ **Design superbe**
- ❌ Peut être overkill si solo

**Option 3 : GitHub Projects**
- ✅ **Gratuit** et intégré à GitHub
- ✅ **Lien direct** code ↔ issues
- ✅ **Automation** (move cards on PR merge)
- ❌ UI moins sexy que Linear

**Mon Conseil :** 
- **Solo au début :** Trello (simplicité)
- **Si équipe future :** Linear (professionnel, scalable)

### 17.3 Design & Prototypage

**UI/UX Design : Figma (Incontournable)**
- ✅ **Gratuit** (3 projets, fichiers illimités)
- ✅ **Collaborative** en temps réel
- ✅ **Prototypage interactif** (cliquable)
- ✅ **Composants réutilisables** (design system)
- ✅ **Plugins** : Iconify, Unsplash, Lorem Ipsum...
- ✅ **Exports** : PNG, SVG, CSS, React code

**Workflow Figma :**
1. **Wireframes** (basse-fidélité, noir & blanc)
2. **Mockups** (haute-fidélité, couleurs, assets)
3. **Prototype** (liens entre écrans, animations)
4. **Handoff** (specs pour dev : espacements, couleurs...)

**Assets Graphiques : Alternatives**
- **Pixel Art** : Aseprite (20€, one-time) - Le meilleur
- **Vectoriel** : Inkscape (gratuit, open-source)
- **Animation** : Spine (pro, 300€) ou DragonBones (gratuit)

### 17.4 Versioning & Collaboration Code

**Git + GitHub (Essentiel)**
- ✅ **Gratuit** pour projets publics/privés
- ✅ **Branches** : feature/nom-feature, bugfix/issue-123
- ✅ **Pull Requests** : Review de code (même si solo, bonne pratique)
- ✅ **Actions** : CI/CD automatique (tests, deploy)

**Structure Repo Suggérée :**
```
village-idle/
├── client/          # Frontend React
│   ├── src/
│   ├── public/
│   └── package.json
├── functions/       # Cloud Functions Firebase
│   ├── src/
│   └── package.json
├── docs/            # Documentation (ou lien vers Notion)
├── assets/          # Assets sources (PSD, Aseprite, audio brut)
├── .github/
│   └── workflows/   # CI/CD
├── README.md
└── .gitignore
```

**Gitflow Simple :**
- `main` : Production (toujours stable)
- `develop` : Intégration continue
- `feature/nom` : Nouvelle feature
- `hotfix/nom` : Fix urgent en prod

### 17.5 Communication & Feedback

**Discord (Communauté)**
- ✅ **Gratuit**
- ✅ **Serveur privé** pour beta testeurs
- ✅ **Canaux** : #annonces, #feedback, #bugs, #general, #off-topic
- ✅ **Roles** : Beta Tester, Commerçant Partenaire, Équipe
- ✅ **Bots** : Intégration GitHub (notifications commits), sondages

**Typeform ou Google Forms (Surveys)**
- Pour collecter feedback structuré
- Exemple : "Questionnaire Post-Session Beta"

**Sentry (Error Tracking)**
- ✅ **Gratuit** jusqu'à 5k events/mois
- ✅ **Alertes** en temps réel (bugs critiques)
- ✅ **Context** : User ID, device, OS, breadcrumbs
- ✅ **Intégration** Slack/Discord (notif instantanée)

### 17.6 Analytics & Métriques

**Mixpanel ou Amplitude (Comportement Utilisateur)**
- ✅ **Gratuit** jusqu'à 100k events/mois (Mixpanel) ou 10M (Amplitude)
- ✅ **Funnels** : Onboarding → 1ère construction → 1ère prod
- ✅ **Retention** : Combien reviennent J+1, J+7, J+30 ?
- ✅ **Cohorts** : Segmenter par ville, niveau, comportement

**Events à Tracker :**
- `app_opened`
- `building_placed` (propriétés : type, level)
- `villager_recruited`
- `research_started`, `research_completed`
- `trade_route_created`
- `event_participated`
- `ad_selected`, `card_generated`, `card_used`
- `purchase_made` (cosmétique)

**Google Analytics (Trafic Web)**
- Pour landing page, blog
- Source de trafic, conversion inscription

---

## 18. CHECKLIST PRÉ-LANCEMENT

### 18.1 Légal & Administratif

- [ ] **Mentions Légales** (site web + app)
  - Éditeur, hébergeur, contact
- [ ] **CGU (Conditions Générales d'Utilisation)**
  - Rédigées par avocat ou template adapté
- [ ] **Politique de Confidentialité (RGPD)**
  - Données collectées, usage, durée rétention, droits
- [ ] **CGV pour Commerçants**
  - Tarifs, obligations, résiliation
- [ ] **Contrat Commerçant (Template)**
  - Signable électroniquement
- [ ] **Déclaration CNIL** (si nécessaire)
  - Pour traitement données personnelles
- [ ] **Assurance Responsabilité Civile Professionnelle**
  - Protection en cas de litige
- [ ] **Statut Juridique**
  - Auto-entrepreneur, SARL, SAS ? (selon ambitions)
- [ ] **Compte Bancaire Pro**
  - Séparer perso/pro (obligation légale)

### 18.2 Technique

- [ ] **Tests Unitaires** (couverture >70%)
- [ ] **Tests E2E** (Cypress, Playwright) - Scénarios critiques
- [ ] **Tests Performances** (Lighthouse score >90)
- [ ] **Tests Compatibilité**
  - iOS Safari, Android Chrome
  - Desktop : Chrome, Firefox, Safari, Edge
- [ ] **Sécurité**
  - Audit Firestore Rules (aucune fuite possible)
  - Scan vulnérabilités (Snyk, npm audit)
  - Rate limiting API (éviter abus)
- [ ] **Monitoring**
  - Sentry actif (alertes configurées)
  - Uptime monitoring (UptimeRobot, gratuit)
- [ ] **Backup**
  - Export Firestore quotidien automatique
  - Stockage externe (Google Cloud Storage)
- [ ] **Documentation Technique**
  - README détaillé (setup, run, deploy)
  - Architecture doc (pour futurs devs)

### 18.3 Contenu & Assets

- [ ] **Assets Complets**
  - 20+ bâtiments (sprites + animations)
  - 10+ villageois (sprites + animations)
  - 15+ icônes ressources
  - UI elements (boutons, modals, menus)
- [ ] **Audio**
  - 3 musiques (menu, jour, soir)
  - 20+ SFX (UI, gameplay, ambiance)
- [ ] **Textes**
  - 100% traduits (si multi-langue)
  - Relecture orthographe/grammaire
  - Ton cohérent (chaleureux, inclusif)
- [ ] **Tutorial**
  - 5-7 étapes interactives
  - Skippable mais encouragé
- [ ] **Quêtes Initiales**
  - 10 quêtes pour les 5 premières heures

### 18.4 Marketing & Communication

- [ ] **Landing Page**
  - Présentation jeu (screenshots, vidéo)
  - Inscription newsletter/beta
  - FAQ
  - Liens réseaux sociaux
- [ ] **Trailer Vidéo** (1-2 min)
  - Gameplay footage
  - Voix-off ou sous-titres
  - Musique entraînante
  - CTA : "Rejoignez la beta !"
- [ ] **Réseaux Sociaux**
  - Comptes créés : Instagram, Twitter/X, Facebook
  - 10+ posts pré-programmés (Hootsuite, Buffer)
  - Hashtags : #IndieGame, #VillageIdle, #Bordeaux
- [ ] **Press Kit**
  - Logos (HD, différentes tailles)
  - Screenshots (10+ captures gameplay)
  - Fact sheet (pitch, features, plateformes, prix)
  - Contact presse
- [ ] **Communiqué de Presse**
  - Annoncer lancement
  - Envoyer à : Presse gaming locale, blogs indés, influenceurs

### 18.5 Support Utilisateur

- [ ] **FAQ Complète** (20+ questions)
  - Comment jouer, bugs communs, contact
- [ ] **Email Support** (support@villageidle.com)
  - Engagement réponse <48h
- [ ] **Discord Serveur**
  - Modération (règles claires)
  - Canaux organisés
- [ ] **In-App Help**
  - Bouton "?" accessible partout
  - Tooltips contextuels

---

## 19. MÉTRIQUES DE SUCCÈS (KPIs)

### 19.1 Métriques Joueurs

**Acquisition :**
- **Téléchargements/Inscriptions** (objectif M1 : 500, M3 : 2000)
- **Source de trafic** (organique, réseaux sociaux, bouche-à-oreille)

**Engagement :**
- **DAU (Daily Active Users)** : Joueurs actifs quotidiens
- **MAU (Monthly Active Users)** : Joueurs actifs mensuels
- **Session duration** : Temps moyen par session (cible : 10-15 min)
- **Sessions per day** : Fréquence de retour (cible : 2-3×/jour)

**Rétention :**
- **D1 Retention** : % joueurs qui reviennent J+1 (cible : >40%)
- **D7 Retention** : J+7 (cible : >20%)
- **D30 Retention** : J+30 (cible : >10%)

**Progression :**
- **Temps pour atteindre Niveau 5** (ajuster si trop long/court)
- **% joueurs complétant tutorial** (cible : >80%)
- **% joueurs établissant 1 route commerciale** (cible : >30%)

**Monétisation (si applicable) :**
- **ARPPU (Average Revenue Per Paying User)** : Revenus moyens par payeur
- **Conversion rate** : % joueurs achetant (cible : 2-5%)

### 19.2 Métriques Commerces

**Acquisition :**
- **Commerces inscrits** (objectif M1 : 10, M6 : 50, M12 : 150)
- **Taux d'acceptation** : % validés vs refusés

**Engagement :**
- **Commerces actifs** : % avec au moins 1 affichage actif
- **Affichages moyens par commerce** (cible : 50+)

**Conversion :**
- **Cartes générées / 100 affichages** (cible : 50-60)
- **Taux d'utilisation cartes** : % cartes utilisées vs générées (cible : 30-50%)

**Rétention :**
- **Churn rate commerçants** : % résiliations (cible : <10%/an)
- **LTV (Lifetime Value)** : Revenus totaux sur durée de vie client

**Satisfaction :**
- **NPS (Net Promoter Score)** : "Recommanderiez-vous à un confrère ?" (cible : >50)

### 19.3 Métriques Systémiques

**Performance :**
- **Temps de chargement** : <3s (cible : <2s)
- **Crash rate** : <0.5%
- **API response time** : <500ms (p95)

**Santé Économie In-Game :**
- **Inflation ressources** : Les ressources deviennent-elles sans valeur ?
- **Progression balanced** : Temps moyen pour débloquer chaque carré (ajuster coûts)

---

## 20. RISQUES & MITIGATION

### 20.1 Risques Techniques

| Risque | Impact | Probabilité | Mitigation |
|--------|--------|-------------|------------|
| **Scaling issues (>10k users)** | Haut | Moyen | Architecture Firebase scalable, monitoring proactif, plan B (migration backend custom) |
| **Bug critique bloquant** | Haut | Moyen | Tests rigoureux, feature flags (rollback rapide), hotfix process <24h |
| **Attaques DDoS/spam** | Moyen | Faible | Rate limiting, Cloudflare protection, captcha si nécessaire |
| **Fraude cartes réduction** | Haut | Moyen | Cryptographie robuste, détection patterns, ban rapide, assurance RC Pro |

### 20.2 Risques Business

| Risque | Impact | Probabilité | Mitigation |
|--------|--------|-------------|------------|
| **Peu de commerces intéressés** | Haut | Moyen | Valider le concept (5-10 commerces pilotes avant lancement), ajuster offre, démarchage actif |
| **Peu de joueurs** | Haut | Moyen | Marketing local intense, partenariats mairies/CCI, bouche-à-oreille, lancement progressif (une ville à la fois) |
| **Chicken & egg (besoin joueurs ET commerces)** | Haut | Élevé | Lancer avec 5-10 commerces déjà signés, puis recruter joueurs, croissance organique douce |
| **Concurrence** | Moyen | Faible | Concept unique (horaires 35h + local ads), first-mover advantage Bordeaux, fidélisation communauté |

### 20.3 Risques Légaux

| Risque | Impact | Probabilité | Mitigation |
|--------|--------|-------------|------------|
| **Non-conformité RGPD** | Haut | Faible | Audit RGPD par avocat, DPO si nécessaire, documentation rigoureuse |
| **Litige commerçant <> joueur** | Moyen | Moyen | Clause disclaimer claire (Village Idle = intermédiaire), médiation proposée, assurance RC Pro |
| **Pub trompeuse (commerçant)** | Moyen | Moyen | Validation manuelle offres, modération, clause contractuelle responsabilité commerçant |

### 20.4 Risques Humains

| Risque | Impact | Probabilité | Mitigation |
|--------|--------|-------------|------------|
| **Burnout développeur (toi)** | Haut | Moyen | Roadmap réaliste, pauses régulières, ne pas hésiter à recruter/déléguer si succès, communauté soutenante |
| **Toxicité communauté** | Moyen | Faible | Modération proactive, règles claires, outils anti-harcèlement, tone positif depuis le début |

---

## 21. CONCLUSION & PROCHAINES ÉTAPES

### 21.1 Récapitulatif

Tu as maintenant un **document de design complet** pour **Village Idle**, un jeu qui :

✅ **Promeut l'équilibre vie/travail** via horaires 35h réalistes  
✅ **Connecte virtuel et réel** via commerces locaux et réductions tangibles  
✅ **Encourage la collaboration** plutôt que la compétition  
✅ **Respecte le joueur** : pas de pay-to-win, pas de FOMO toxique  
✅ **A un modèle économique viable** : commerces + cosmétiques optionnels  

### 21.2 Prochaines Étapes Concrètes

**Cette Semaine :**
1. ☐ **Créer un espace Notion** et y transférer ce document structuré
2. ☐ **Choisir les outils** : Figma (design), Trello/Linear (project management)
3. ☐ **Valider le concept** auprès de 3-5 personnes (amis, proches) → Recueillir feedback

**Semaine Prochaine :**
4. ☐ **Maquettes Figma** : Esquisser les 5 écrans principaux (Village, Menu Construction, Villageois, Routes, Commerces)
5. ☐ **Setup technique** : Créer repo GitHub, initialiser projet React + Firebase
6. ☐ **Premiers assets** : Trouver/créer 5 sprites basiques (Maire, Champ, Forêt, Route, Cabane)

**Mois 1 :**
7. ☐ **Développer MVP Core** (Sprints 1-4 de la roadmap)
8. ☐ **Tester en interne** : Jouer 1h/jour, noter ce qui marche/marche pas
9. ☐ **Contacter 2-3 commerces pilotes** : Tester intérêt, recueillir feedback sur le concept

### 21.3 Conseils Finaux

**🎯 Focus :**
- Ne te disperse pas : **MVP d'abord**, features fancy après
- **Un carré 16×16 + 5 bâtiments + 1 villageois + horaires = jeu jouable**
- Le système pub peut venir APRÈS validation du gameplay core

**💬 Communauté :**
- Parle de ton projet dès maintenant (réseaux sociaux, forums gamedev)
- Transparence = confiance = early adopters motivés
- Documente ton dev (devlog) : c'est du marketing gratuit

**🔄 Itération :**
- Ce document n'est PAS gravé dans le marbre
- Teste, apprends, ajuste
- Certaines idées ne marcheront pas → c'est normal, pivoter intelligemment

**🚀 Ambition Réaliste :**
- Vise **500joueurs actifs en 6 mois** (objectif atteignable)
- Si tu atteins ça, tu as validé le concept → Scale ensuite
- Mieux vaut un petit jeu adoré par 500 personnes qu'un gros jeu ignoré par des millions

**⚖️ Équilibre Vie/Travail (pour toi aussi !) :**
- Applique à toi-même la philosophie du jeu : pas de crunch
- 20-25h/semaine de dev sur projet perso = soutenable long terme
- Marathon, pas sprint

**🤝 Réseau :**
- Rejoins des communautés gamedev (Discord, Reddit r/gamedev, r/incremental_games)
- Participe à des game jams (même si pas pour ce projet) : networking
- Cherche un co-fondateur si opportunité (compétences complémentaires)

---

## 22. RESSOURCES UTILES

### 22.1 Apprentissage Technique

**React + TypeScript :**
- [React Docs Officielle](https://react.dev) (nouvelle doc 2023, excellente)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- Cours : "Epic React" par Kent C. Dodds (payant mais top)

**PixiJS (Rendering 2D) :**
- [PixiJS Docs](https://pixijs.com/guides)
- Tutorial : "PixiJS Essentials" sur YouTube (GamesFromScratch)

**Firebase :**
- [Firebase Docs](https://firebase.google.com/docs)
- Cours Gratuit : "Firebase for Web" sur Fireship.io

**Game Design Incrémental :**
- Livre : "The Art of Game Design" - Jesse Schell
- Article : "Designing Incremental Games" (Gamasutra/Game Developer)
- Analyser : Cookie Clicker, Adventure Capitalist, Idle Miner (ce qui marche/marche pas)

### 22.2 Assets Gratuits/Abordables

**Pixel Art :**
- [OpenGameArt.org](https://opengameart.org) (CC0/CC-BY)
- [Itch.io Asset Packs](https://itch.io/game-assets/free) (beaucoup gratuit)
- [Kenney.nl](https://kenney.nl) (1000+ assets CC0, qualité pro)

**Audio :**
- Musique : [Incompetech](https://incompetech.com) (Kevin MacLeod, CC-BY)
- SFX : [Freesound.org](https://freesound.org) (CC0/CC-BY)
- [Zapsplat](https://www.zapsplat.com) (gratuit avec attribution)

**Fonts :**
- [Google Fonts](https://fonts.google.com) (toutes gratuites)
- [DaFont](https://www.dafont.com) (vérifier licences)

**Icônes :**
- [Iconify](https://iconify.design) (200k+ icônes, open-source)
- [Flaticon](https://www.flaticon.com) (freemium)

### 22.3 Inspiration & Communauté

**Jeux Similaires à Étudier :**
- **A Dark Room** (minimalisme, narration)
- **Kittens Game** (complexité progressive)
- **Idle Skilling** (multi-ressources)
- **Melvor Idle** (inspiré RuneScape, très profond)
- **NGU Idle** (humour, meta-progression)

**Communautés :**
- Reddit : r/incremental_games (27k+ membres, actif, feedback)
- Discord : "Incremental Games Plaza" (serveur principal)
- Twitter/X : #incrementalgames, #indiedev
- Forum : Kongregate (Idle/Incremental section)

**Blogs/Newsletters Gamedev :**
- [Gamasutra/Game Developer](https://www.gamedeveloper.com)
- [GameDev.net](https://www.gamedev.net)
- Newsletter : "Game Developer Weekly"

### 22.4 Outils de Productivité

**Focus & Anti-Distraction :**
- **Forest** (app mobile/web) : Pomodoro gamifié
- **Freedom** : Bloquer sites distrayants pendant dev sessions
- **Notion** : To-do + Notes tout-en-un

**Musique pour Coder :**
- [Brain.fm](https://brain.fm) (musique scientifiquement optimisée)
- Playlists Lo-fi sur Spotify/YouTube

**Santé Mentale :**
- **Pause régulières** : Technique Pomodoro (25 min travail / 5 min pause)
- **Exercice** : 30 min/jour minimum (marche, sport)
- **Sommeil** : 7-8h/nuit (non négociable pour créativité)

---

## 23. MESSAGE FINAL

### 23.1 Ce que tu as entre les mains

Ce document représente **40+ pages de game design détaillé**, équivalent à :
- 2-3 semaines de travail d'un game designer professionnel
- Un GDD (Game Design Document) complet pour pitcher à des investisseurs
- Une roadmap de 12+ mois de développement

**Tu n'es plus à l'étape "j'ai une idée vague".**  
Tu as maintenant un **blueprint complet** pour construire quelque chose d'unique.

### 23.2 Pourquoi ce projet peut réussir

**1. Concept Différenciant :**
- Aucun jeu ne combine idle game + horaires réalistes + commerces locaux
- Tu résous un vrai problème : connecter virtuel et physique, soutenir l'économie locale

**2. Timing :**
- Post-COVID, les gens recherchent du sens, de la communauté locale
- Tendance "slow gaming", lassitude des jeux hyper-monétisés
- Montée de la conscience écologique/locale (acheter local = valorisé)

**3. Barrière à l'Entrée Faible (Joueurs) :**
- Gratuit, pas de pay-to-win
- Accessible (idle = casual)
- Message positif (équilibre vie/travail)

**4. Monétisation Éthique & Viable :**
- Commerces paient volontairement (win-win)
- Pas de dépendance à pub intrusive ou microtransactions agressives
- Scalabilité : 1 ville → 10 villes → 100 villes

### 23.3 Les Défis Réels

**Ne sous-estime pas :**
- **Temps de dev** : 6-12 mois solo (à temps partiel) pour MVP
- **Marketing** : Build it and they will come = FAUX. Marketing = 50% du travail
- **Gestion communauté** : Support, modération, événements = chronophage
- **Légal** : CGU, RGPD, contrats = coûts avocat (budget 2-5k€)

**Mais tu as des avantages :**
- Concept validable rapidement (5 commerces + 50 joueurs = proof of concept)
- Marché de niche mais passionné (incremental gamers sont fidèles)
- Potentiel viral local (bouche-à-oreille quartier par quartier)

### 23.4 Mon conseil ultime

**Commence petit. Pense grand.**

**Semaine 1-4 :** Prototype jouable (1 carré, 3 bâtiments, 1 villageois, horaires fonctionnels)  
↓  
**Si fun :** Continue (MVP complet)  
**Si pas fun :** Pivoter ou abandonner (mieux vaut 1 mois perdu que 12)

**Mois 3-6 :** MVP + 10 commerces + 100 joueurs beta Bordeaux  
↓  
**Si traction :** Scale (autres villes, features avancées)  
**Si pas traction :** Analyser pourquoi, ajuster, ou pivoter

**Mois 12+ :** Si 1000+ joueurs actifs + 50+ commerces payants → Tu as un business viable. Alors :
- Recruter (dev, community manager)
- Lever des fonds (si besoin) ou bootstrapper
- Expansion nationale/internationale

---

## 24. APPEL À L'ACTION

**Maintenant, c'est à toi de jouer.**

1. **Sauvegarde ce document** (Notion, PDF, Markdown)
2. **Partage-le** (si tu cherches cofondateur/feedback)
3. **Commence par la plus petite action possible** :
   - Créer le repo GitHub
   - Dessiner le premier sprite
   - Écrire 10 lignes de code
   - Contacter 1 commerçant pour valider l'intérêt

**Ne vise pas la perfection. Vise le progrès.**

Un jeu indie à succès n'est pas fait en un jour.  
C'est **1% de progrès quotidien pendant des mois.**

**Tu as le plan.**  
**Tu as les outils.**  
**Tu as la vision.**

**Il ne manque qu'une chose : l'exécution.**

---

## 25. CRÉDITS & REMERCIEMENTS

Ce document a été co-créé avec toi lors d'une session de brainstorming approfondie. Toutes les idées sont le fruit de notre collaboration.

**Inspiration :**
- Stardew Valley (farming relaxant)
- Animal Crossing (communauté chaleureuse)
- Cookie Clicker (idle pionnier)
- Melvor Idle (profondeur gameplay)
- Untitled Goose Game (succès indie français)

**Outils Utilisés pour Cette Doc :**
- Claude (Anthropic) pour structuration et suggestions
- Ton cerveau pour la vision créative originale

---

## 📞 CONTACT & SUPPORT

Si tu as des questions, veux discuter de certains points, ou as besoin de clarifications :

**Options :**
1. **Revenir ici** : Continue la conversation, je suis là pour affiner
2. **Communauté Gamedev** : Poster sur r/gamedev, r/incremental_games (feedback externe)
3. **Mentorat** : Chercher un mentor (LinkedIn, AngelList, meetups locaux)

**Je te souhaite une réussite totale dans ce projet. 🚀**

Le monde a besoin de jeux qui promeuvent l'équilibre, la communauté, et le soutien local.

**Village Idle peut être ce jeu.**

**À toi de le construire. 💪**

---

# FIN DU DOCUMENT

**Total : ~25,000 mots | ~50 pages A4**

**Statut : Complet & Prêt à l'Emploi**

---

**PS :** Si tu développes ce jeu et qu'il réussit, envoie-moi un message. J'adorerais voir le résultat final ! 😊

**PPS :** N'oublie pas de prendre soin de toi. Le meilleur jeu du monde ne vaut rien si tu t'épuises à le créer. Applique les 35h/semaine à toi-même. ❤️