# LuxeStay - Démarrage rapide

## 🚀 Démarrage en 5 minutes

### 1. Prérequis
- Backend API en cours d'exécution sur `http://localhost:3000`
- Node.js 18+
- pnpm installé

### 2. Installation

```bash
cd /vercel/share/v0-project
pnpm install
```

### 3. Démarrer l'application

```bash
pnpm dev
```

L'application est maintenant disponible sur `http://localhost:3000` (ou le prochain port disponible).

---

## 📍 Pages principales

### Pages publiques
- **Accueil** (`/`) - Page de bienvenue avec hébergements vedettes
- **Chambres** (`/rooms`) - Liste de toutes les chambres avec filtres
- **Détails de chambre** (`/rooms/:id`) - Vue détaillée avec option de réservation
- **À propos** (`/about`) - Informations sur LuxeStay
- **Contact** (`/contact`) - Formulaire de contact

### Authentification
- **Connexion** (`/login`) - Connexion utilisateur
- **Inscription** (`/signup`) - Créer un nouveau compte

### Tableau de bord client
- **Accueil** (`/dashboard`) - Vue d'ensemble des réservations
- **Mes réservations** (`/dashboard/bookings`) - Gérer les réservations
- **Profil** (`/dashboard/profile`) - Informations personnelles

### Tableau de bord administrateur
- **Accueil** (`/admin`) - Aperçu des opérations
- **Chambres** (`/admin/rooms`) - Gérer les chambres
- **Types de chambre** (`/admin/room-types`) - Gérer les types
- **Réservations** (`/admin/bookings`) - Voir toutes les réservations

---

## 🔑 Accounts de test

Pour tester, utilisez le formulaire d'inscription avec:
- Email: `test@example.com`
- Mot de passe: `password123`
- Nom: `Utilisateur Test`

Pour obtenir un compte administrateur, modifiez le rôle directement dans la base de données ou utilisez un script administrateur.

---

## 🎯 Fonctionnalités principales

### Pour les clients
✅ Parcourir les chambres  
✅ Voir les détails et amenités  
✅ Réserver une chambre  
✅ Gérer les réservations  
✅ Suivre les paiements  
✅ Annuler les réservations  

### Pour les administrateurs
✅ Voir le tableau de bord analytique  
✅ Créer/modifier/supprimer des chambres  
✅ Gérer les types de chambres  
✅ Voir toutes les réservations  
✅ Suivre les revenus  

---

## 🔧 Configuration

### Changer l'URL du backend

Éditez `lib/api/client.ts`:

```typescript
const API_BASE_URL = 'https://votre-domaine.com/api'
```

### Ajouter des variables d'environnement

Créez un fichier `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## 📦 Structure des fichiers clés

```
app/
├── page.tsx              # Accueil
├── login/page.tsx        # Connexion
├── signup/page.tsx       # Inscription
├── rooms/
│   ├── page.tsx         # Liste des chambres
│   └── [id]/page.tsx    # Détails d'une chambre
├── dashboard/           # Tableau de bord client
│   ├── page.tsx
│   ├── bookings/
│   └── profile/
└── admin/               # Tableau de bord admin
    ├── page.tsx
    ├── rooms/
    ├── room-types/
    └── bookings/

components/
├── public/              # En-têtes, pieds de page, héros
├── dashboard/           # Barre latérale du tableau de bord
├── admin/               # Composants administrateur
├── bookings/            # Dialogues de réservation
└── ui/                  # Composants réutilisables

hooks/
├── useAuth.ts           # Authentification
├── useRooms.ts          # Gestion des chambres
└── useBookings.ts       # Gestion des réservations

lib/
├── api/
│   ├── client.ts        # Configuration Axios
│   ├── auth.ts          # Service authentification
│   ├── rooms.ts         # Service chambres
│   └── bookings.ts      # Service réservations
└── types.ts             # Types TypeScript
```

---

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `app/globals.css`:

```css
:root {
  --primary: 142 35% 32%;      /* Vert forêt */
  --secondary: 34 60% 88%;      /* Beige chaud */
  --accent: 42 89% 52%;         /* Or */
}
```

### Polices
Les polices sont définies dans `app/layout.tsx`:
- Headings: Playfair Display
- Body: Inter

### Theme
Le thème peut être commuté en haut à droite (clair/sombre).

---

## 🚀 Déploiement sur Vercel

1. Connectez votre repository GitHub à Vercel
2. Vercel détectera automatiquement Next.js
3. Configurez les variables d'environnement (NEXT_PUBLIC_API_URL)
4. Déployez!

Ou manuellement:

```bash
npm install -g vercel
vercel
```

---

## 📚 Documentation

- **API Reference** - Voir `API_REFERENCE.md`
- **Setup complet** - Voir `SETUP.md`
- **Code principal** - Voir le fichier `README.md`

---

## 🆘 Dépannage

### "Cannot GET /api/..."
Le backend n'est pas en cours d'exécution. Démarrez-le sur `http://localhost:3000`.

### "401 Unauthorized" partout
Le token a expiré ou est invalide. Reconnectez-vous.

### Les styles ne s'appliquent pas
Assurez-vous que Tailwind est construit:
```bash
pnpm dev
```

### Les changements ne s'appliquent pas
Videz le cache:
```bash
rm -rf .next
pnpm dev
```

---

## 💡 Conseils

1. **Mode développement** - Utilisez `pnpm dev` pour le rechargement à chaud
2. **DevTools** - Utilisez React DevTools pour inspecter les composants
3. **Network** - Utilisez les DevTools du navigateur pour voir les appels API
4. **Console** - Vérifiez la console pour les erreurs

---

## 🤝 Support

- Documentation Next.js: https://nextjs.org/docs
- shadcn/ui: https://ui.shadcn.com
- Tailwind CSS: https://tailwindcss.com
- React Query: https://tanstack.com/query/latest

---

## ✨ Prochaines étapes

1. Testez la navigation et l'UI
2. Créez un compte test
3. Réservez une chambre
4. Explorez le tableau de bord administrateur
5. Personnalisez les couleurs/styles

Bon codage! 🎉
