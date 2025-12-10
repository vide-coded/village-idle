# Feature 012 : Local Ads Core

## 📋 Vue d'Ensemble
C'est la feature "Signature" du jeu. Elle permet d'afficher des publicités pour des commerces locaux réels sur des panneaux d'affichage dans le village virtuel. Le système est opt-in et respectueux de la vie privée.

## 🎯 Objectifs Métier
- [ ] Permettre au joueur de choisir une publicité locale à afficher.
- [ ] Comptabiliser le temps d'affichage pour générer des récompenses.
- [ ] Gérer le catalogue de commerces partenaires (géolocalisé).

## 🔗 Dépendances
**Prérequis** :
- Feature #003 (Building System) : Le panneau pub est un bâtiment.
- Feature #014 (Merchant Dashboard) : Source des données pubs.

**Impacte** :
- Feature #013 (Discount Cards) : Générées par l'affichage.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface AdDisplay {
  id: string;
  villageId: string;
  buildingId: string; // Le panneau d'affichage
  merchantId: string;
  adContent: {
    name: string;
    logoUrl: string;
    color: string;
  };
  startedAt: number;
  accumulatedTime: number; // en secondes
  lastUpdate: number;
  status: 'active' | 'paused';
}

interface MerchantPublicProfile {
  id: string;
  name: string;
  category: string;
  city: string;
  offers: { [level: string]: string }; // Description des réductions
}
```

### Règles Métier
1.  **RG-001 : Opt-in** : Aucune pub n'est affichée sans action explicite du joueur ("Louer ce panneau").
2.  **RG-002 : Géolocalisation Floue** : Le joueur indique sa ville (ex: "Bordeaux"). Pas de GPS précis requis. On affiche les commerces de cette ville.
3.  **RG-003 : Comptage Temps** : Le temps ne s'accumule que si le panneau est actif. (Option : Bonus si jeu ouvert vs background).

### Intégration Visuelle
- Le panneau d'affichage (Billboard) a une texture dynamique.
- PixiJS charge le logo du commerçant et l'applique sur le sprite du panneau.

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN un panneau d'affichage vide
WHEN je clique dessus et choisis "Boulangerie Dupont" (Bordeaux)
THEN le panneau affiche le logo de la boulangerie
AND un compteur de temps démarre

GIVEN un panneau affichant une pub depuis 1 heure
WHEN je reviens dans le jeu
THEN le compteur indique 1h (ou temps accumulé selon règles)

GIVEN je change de ville dans les paramètres
THEN la liste des commerces disponibles se met à jour
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Aucun commerce dans la ville du joueur ?
    - → Afficher des "Pubs Fictives" (Lore du jeu) ou des partenaires nationaux/online si disponible.
- **Scénario 2** : Commerce arrête son partenariat ?
    - → Notifier le joueur, arrêter le compteur, proposer de changer de pub (Bonus de compensation).

## 🎨 Maquettes/UI
- **Catalogue Pubs** : Liste filtrable (Restaurant, Mode, etc.) avec aperçu des récompenses (Bronze/Argent/Or).
- **Panneau In-Game** : Doit s'intégrer au style pixel art/cozy (pas de photo réaliste moche, logo stylisé ou pixelisé auto).

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Backend (3h)
- [ ] Créer la collection `merchants` (public read).
- [ ] Implémenter la recherche par ville.

### Étape 2 : Logic (3h)
- [ ] Implémenter le système de tracking de temps (`AdManager`).
- [ ] Gérer la persistance de l'état d'affichage.

### Étape 3 : Rendering (3h)
- [ ] Créer le bâtiment `Billboard` avec texture dynamique.
- [ ] Créer l'UI de sélection de pub.

**Effort Total Estimé** : 9 heures
