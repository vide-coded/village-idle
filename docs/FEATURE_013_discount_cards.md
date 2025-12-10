# Feature 013 : Discount Cards

## 📋 Vue d'Ensemble
Cette feature gère la récompense finale du système de publicité : la génération, le stockage et la validation sécurisée des cartes de réduction utilisables dans le monde réel.

## 🎯 Objectifs Métier
- [ ] Générer une carte quand le temps d'affichage requis est atteint.
- [ ] Sécuriser la carte via QR Code unique et crypté.
- [ ] Permettre la validation par le commerçant.

## 🔗 Dépendances
**Prérequis** :
- Feature #012 (Local Ads Core).

**Impacte** :
- Feature #014 (Merchant Dashboard) : Outil de validation.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface DiscountCard {
  id: string;
  userId: string;
  merchantId: string;
  level: 'bronze' | 'silver' | 'gold' | 'diamond';
  discountValue: string; // ex: "-10%"
  qrCodeData: string; // Token signé
  status: 'active' | 'used' | 'expired';
  expiresAt: number;
  createdAt: number;
}
```

### Règles Métier
1.  **RG-001 : Paliers** :
    - Bronze : 7 jours d'affichage.
    - Argent : 14 jours.
    - Or : 30 jours.
2.  **RG-002 : Validité** : Une carte a une durée de vie limitée (ex: 30 jours après génération).
3.  **RG-003 : Usage Unique** : Une fois scannée et validée, la carte passe en statut `used` et ne peut plus servir.
4.  **RG-004 : Sécurité** : Le QR code contient un payload signé par le serveur (HMAC/JWT) pour empêcher la falsification.

### Flux de Validation
1.  Joueur montre QR Code sur son téléphone.
2.  Commerçant scanne avec son Dashboard/App.
3.  Serveur vérifie signature + statut + expiration.
4.  Si OK -> Serveur marque `used` -> Commerçant voit "Valide" -> Joueur reçoit notif "Merci !".

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN j'ai accumulé 7 jours d'affichage pour "Boulangerie Dupont"
WHEN je clique sur "Récupérer récompense"
THEN une Carte Bronze est ajoutée à mon portefeuille
AND le compteur de temps est reset (ou continue pour le niveau suivant, à définir)

GIVEN une carte expirée
WHEN le commerçant la scanne
THEN le système renvoie "Invalide / Expirée"

GIVEN une carte valide
WHEN elle est scannée avec succès
THEN elle disparaît de mes cartes actives (passe en historique)
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Pas de réseau chez le commerçant ?
    - → Le scan requiert internet pour valider l'unicité. Si offline, impossible de garantir non-réutilisation. (Message : "Connexion requise").

## 🎨 Maquettes/UI
- **Portefeuille (Wallet)** : Liste des cartes sous forme de tickets virtuels (couleur selon niveau).
- **Vue Carte** : Affichage plein écran du QR Code + Instructions pour le commerçant.

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Generation Logic (3h)
- [ ] Implémenter la Cloud Function `generateCard` (vérifie temps, crée doc, signe token).
- [ ] Implémenter la crypto (JWT signing).

### Étape 2 : Wallet UI (3h)
- [ ] Créer l'interface Portefeuille.
- [ ] Intégrer une lib d'affichage QR Code (`react-qr-code`).

### Étape 3 : Validation API (3h)
- [ ] Implémenter l'endpoint `validateCard` (utilisé par le dashboard commerçant).

**Effort Total Estimé** : 9 heures
