# Feature 011 : Social & Trade

## 📋 Vue d'Ensemble
Cette feature introduit l'interaction entre joueurs. Elle permet de découvrir d'autres villages, d'établir des routes commerciales pour échanger des ressources, et de visiter les villages amis.

## 🎯 Objectifs Métier
- [ ] Permettre la recherche et l'ajout d'amis (Code Ami).
- [ ] Mettre en place des contrats d'échange de ressources (Routes Commerciales).
- [ ] Créer un système de "Visite" (lecture seule du village d'un autre).

## 🔗 Dépendances
**Prérequis** :
- Feature #001 (Core Architecture) pour Auth et DB.
- Feature #004 (Resource System) pour les échanges.

**Impacte** :
- Feature #009 (UI) : Interfaces sociales.

---

## 📐 Spécifications Techniques

### Modèle de Données
```typescript
interface TradeRoute {
  id: string;
  initiatorId: string;
  receiverId: string;
  resourceGiven: { type: string; amount: number };
  resourceReceived: { type: string; amount: number };
  status: 'pending' | 'active' | 'cancelled';
  createdAt: number;
  lastExchange: number;
}

interface FriendRelationship {
  userId1: string;
  userId2: string;
  status: 'pending' | 'friends';
  reputationScore: number; // Points d'amitié
}
```

### Règles Métier
1.  **RG-001 : Échange Quotidien** : Les routes commerciales s'exécutent une fois par 24h (reset à minuit ou heure fixe).
2.  **RG-002 : Validation Stock** : Si l'un des joueurs n'a pas les ressources requises au moment de l'échange, la route est "mise en pause" (pas d'échange ce jour-là) + Notification.
3.  **RG-003 : Limite Routes** : Nombre de routes actives limité par le niveau du Maire ou Tech (ex: Base 1, +1 par niveau Social).

### Endpoints API (Cloud Functions)
- `createTradeOffer(targetId, offer)`
- `acceptTradeOffer(offerId)`
- `cancelTradeRoute(routeId)`
- `visitVillage(villageId)` -> Retourne le snapshot du village (read-only).

---

## 🧪 Critères d'Acceptation
```gherkin
GIVEN j'ai un ami "Bob"
WHEN je lui propose "100 Bois contre 50 Pierre"
THEN Bob reçoit une notification de demande

GIVEN une route active avec Bob
WHEN le cycle journalier passe
AND nous avons tous les deux les stocks nécessaires
THEN mes 100 Bois sont déduits et je reçois 50 Pierre
AND inversement pour Bob

GIVEN je visite le village de Bob
THEN je vois ses bâtiments et villageois
BUT je ne peux rien modifier
```

## ⚠️ Cas Limites & Gestion d'Erreurs
- **Scénario 1** : Suppression de compte d'un ami ?
    - → Les routes associées sont annulées automatiquement.
- **Scénario 2** : Spam de demandes ?
    - → Limiter à X demandes actives par jour. Bloquer un utilisateur.

## 🎨 Maquettes/UI
- **Centre Social** : Bâtiment ou Menu dédié.
- **Liste Routes** : Affichage clair des flux (IN/OUT) et statut (Actif/Pause).
- **Mode Visiteur** : UI simplifiée (pas de menu construction), bouton "Retour à mon village".

---

## 🚀 Plan d'Implémentation Suggéré

### Étape 1 : Backend Logic (4h)
- [ ] Créer les collections Firestore `tradeRoutes` et `friends`.
- [ ] Implémenter les Cloud Functions de gestion des offres.
- [ ] Implémenter le Cron Job pour l'exécution quotidienne des échanges.

### Étape 2 : UI Social (3h)
- [ ] Créer l'interface de gestion d'amis (Ajout par code, Liste).
- [ ] Créer l'interface de gestion des routes.

### Étape 3 : Visite (3h)
- [ ] Adapter le moteur de rendu pour charger un `villageState` arbitraire en lecture seule.

**Effort Total Estimé** : 10 heures
