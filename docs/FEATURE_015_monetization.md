# Feature 015 : Monetization

## 📋 Vue d'Ensemble
Cette feature gère les aspects économiques "Premium" du jeu, en se concentrant sur une monétisation éthique (Cosmétiques uniquement) et durable.

## 🎯 Objectifs Métier
- [ ] Mettre en place une boutique de cosmétiques (Skins, Décors).
- [ ] Gérer une monnaie premium (si nécessaire, ou achat direct).
- [ ] Intégrer les paiements (Stripe / In-App Purchase).

## 🔗 Dépendances
**Prérequis** :
- Feature #001 (Core Architecture).

**Impacte** :
- Feature #003 (Building System) : Skins de bâtiments.
- Feature #005 (Villager Core) : Skins de villageois.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface Product {
  id: string;
  type: 'skin_villager' | 'skin_building' | 'decoration';
  name: string;
  priceEur: number;
  assetId: string;
}

interface Purchase {
  id: string;
  userId: string;
  productId: string;
  amount: number;
  status: 'completed' | 'refunded';
  createdAt: number;
}
```

### Règles Métier
1.  **RG-001 : No Pay-to-Win** : Aucun item vendu ne doit donner d'avantage de gameplay (vitesse, production). Uniquement visuel.
2.  **RG-002 : Restauration** : Les achats sont liés au compte et doivent être restaurables sur tout device.
3.  **RG-003 : Battle Pass (Optionnel)** : Système de progression saisonnier avec version gratuite et payante.

### Intégration Paiement
- Web : Stripe Checkout.
- Mobile (Futur) : Apple IAP / Google Play Billing.

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN je n'ai pas le skin "Maison Hantée"
WHEN je l'achète dans la boutique
THEN il devient disponible dans le menu "Apparence" de mes maisons
AND je reçois une facture par email

GIVEN je change de téléphone
WHEN je me reconnecte
THEN je retrouve tous mes skins achetés
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Échec paiement ?
    - → Géré par Stripe, retour à la boutique avec message erreur.
- **Scénario 2** : Remboursement ?
    - → Géré via support admin, révoque l'accès au skin.

## 🎨 Maquettes/UI
- **Boutique** : Grille de produits avec prévisualisation.
- **Inventaire Cosmétique** : Interface pour équiper les skins.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Backend Payment (4h)
- [ ] Configurer Stripe.
- [ ] Créer les Cloud Functions pour créer les sessions de paiement et gérer les webhooks.

### Étape 2 : Shop UI (3h)
- [ ] Créer l'interface boutique.
- [ ] Intégrer le flux d'achat.

### Étape 3 : Cosmetic System (3h)
- [ ] Adapter les systèmes de rendu (Bâtiments/Villageois) pour supporter les skins dynamiques.

**Effort Total Estimé** : 10 heures
