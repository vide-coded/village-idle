# Feature 014 : Merchant Dashboard

## 📋 Vue d'Ensemble
Le Merchant Dashboard est une application web distincte (ou une section dédiée du site) destinée aux commerçants partenaires. Elle leur permet de gérer leur profil, leurs offres, et de valider les cartes de réduction des joueurs.

## 🎯 Objectifs Métier
- [ ] Offrir une interface B2B simple et efficace.
- [ ] Permettre l'édition des informations du commerce (Logo, Offres).
- [ ] Fournir un scanner de QR Code (Webcam mobile).
- [ ] Afficher des statistiques d'impact (Vues, Visites).

## 🔗 Dépendances
**Prérequis** :
- Feature #001 (Core Architecture) pour l'Auth (Rôle Merchant).
- Feature #013 (Discount Cards) pour la validation.

**Impacte** :
- Feature #012 (Local Ads Core) : Les données éditées ici sont affichées dans le jeu.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface MerchantStats {
  merchantId: string;
  period: string; // "2023-10"
  views: number; // Nombre d'affichages in-game
  clicks: number; // Nombre de sélections
  cardsGenerated: number;
  cardsRedeemed: number;
}

// Rôles Firebase Auth
// Custom Claim: { merchant: true, merchantId: "xyz" }
```

### Règles Métier
1.  **RG-001 : Validation Compte** : Un compte commerçant doit être validé manuellement par l'admin avant de pouvoir publier des offres.
2.  **RG-002 : Edition Offres** : La modification d'une offre (ex: passer de -10% à -15%) notifie les joueurs ayant une carte active (ou s'applique uniquement aux nouvelles cartes, à définir. MVP = s'applique aux nouvelles).
3.  **RG-003 : Scanner** : Le scanner doit fonctionner sur mobile via le navigateur (API MediaDevices).

### Architecture
- Peut être une app React séparée (`merchant.villageidle.com`) ou une route protégée (`/merchant`).
- Utilise la même base Firebase mais avec des règles de sécurité strictes.

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN je suis un commerçant connecté
WHEN je scanne un QR code valide
THEN une modale verte s'affiche "Carte Valide : -10%"
AND la transaction est enregistrée dans mes stats

GIVEN je modifie mon logo
THEN le changement est répercuté dans le jeu sous 24h (cache)
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Caméra non disponible ?
    - → Fallback : Saisie manuelle du code alphanumérique sous le QR code.

## 🎨 Maquettes/UI
- **Dashboard Home** : Graphiques simples (Vues/Visites).
- **Scanner** : Vue caméra plein écran avec cadre de visée.
- **Profil** : Formulaire d'édition des infos boutique.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Setup B2B (2h)
- [ ] Configurer les Custom Claims Firebase pour le rôle `merchant`.
- [ ] Créer le layout Dashboard.

### Étape 2 : Scanner (4h)
- [ ] Intégrer une librairie de scan QR (`react-qr-reader`).
- [ ] Connecter à l'API de validation (#013).

### Étape 3 : Stats & Profile (3h)
- [ ] Créer les vues de statistiques.
- [ ] Créer le formulaire d'édition de profil.

**Effort Total Estimé** : 9 heures
