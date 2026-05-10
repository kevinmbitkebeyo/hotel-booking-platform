# LuxeStay - Configuration et Démarrage

## Prérequis

- Node.js 18+ 
- Backend API en cours d'exécution sur `http://localhost:3000`
- pnpm ou npm installé

## Installation

```bash
# Cloner et installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm dev
```

L'application sera disponible sur `http://localhost:3000`

## Configuration

### Variables d'environnement

Le projet utilise l'URL de base du backend : `http://localhost:3000`

Pour modifier cette URL, éditez `/vercel/share/v0-project/lib/api/client.ts` :

```typescript
const API_BASE_URL = 'http://localhost:3000'
```

## Architecture

### Structure des dossiers

```
app/
  ├── layout.tsx                    # Mise en page racine
  ├── page.tsx                      # Page d'accueil
  ├── login/                        # Pages d'authentification
  ├── signup/
  ├── rooms/                        # Pages publiques des chambres
  ├── about/                        # Pages publiques
  ├── contact/
  ├── dashboard/                    # Tableau de bord utilisateur
  ├── admin/                        # Tableau de bord administrateur
  └── [autres pages]

components/
  ├── public/                       # Composants de la section publique
  ├── dashboard/                    # Composants du tableau de bord
  ├── admin/                        # Composants administrateur
  ├── auth/                         # Formulaires d'authentification
  ├── bookings/                     # Composants de réservation
  ├── rooms/                        # Composants de chambres
  └── ui/                           # Composants shadcn/ui

hooks/
  ├── useAuth.ts                    # Gestion de l'authentification
  ├── useRooms.ts                   # Gestion des chambres
  └── useBookings.ts                # Gestion des réservations

lib/
  ├── api/
  │   ├── client.ts                 # Client Axios
  │   ├── auth.ts                   # Service d'authentification
  │   ├── rooms.ts                  # Service des chambres
  │   └── bookings.ts               # Service des réservations
  └── types.ts                      # Définitions TypeScript
```

## Endpoints API

### Authentification
- `POST /auth/signup` - Inscription
- `POST /auth/signin` - Connexion
- `GET /auth/profile` - Profil utilisateur

### Chambres
- `GET /rooms` - Liste des chambres
- `GET /rooms/:id` - Détails d'une chambre
- `POST /rooms` (admin) - Créer une chambre
- `PUT /rooms/:id` (admin) - Modifier une chambre
- `DELETE /rooms/:id` (admin) - Supprimer une chambre

### Types de chambre
- `GET /room-types` - Liste des types
- `POST /room-types` (admin) - Créer un type

### Réservations
- `POST /bookings` - Créer une réservation
- `GET /bookings/available` - Chambres disponibles
- `GET /bookings/mine` - Mes réservations
- `PATCH /bookings/:id/cancel` - Annuler une réservation
- `GET /bookings` (admin) - Toutes les réservations

### Paiement
- `POST /pay/:id` - Effectuer un paiement

## Authentification

Le token JWT est stocké dans `localStorage` sous la clé `auth_token`.

Les tokens sont automatiquement attachés à tous les en-têtes de requête via l'intercepteur dans `lib/api/client.ts`.

## Composants clés

### Dialogues et Modales

**BookingDialog** - Réserver une chambre
```tsx
<BookingDialog
  roomId={roomId}
  roomPrice={price}
  roomName={name}
  isOpen={isOpen}
  onOpenChange={setIsOpen}
/>
```

**RoomFormDialog** - Créer/modifier une chambre (admin)
```tsx
<RoomFormDialog
  room={editingRoom}
  isOpen={isOpen}
  onOpenChange={setIsOpen}
  onSuccess={refetch}
/>
```

**ConfirmationDialog** - Confirmation d'actions destructrices
```tsx
<ConfirmationDialog
  title="Confirmer"
  description="Êtes-vous sûr?"
  actionLabel="Supprimer"
  onConfirm={handleDelete}
  isOpen={isOpen}
  onOpenChange={setIsOpen}
/>
```

### Hooks personnalisés

**useAuth()**
```tsx
const { user, isAuthenticated, isAdmin, isLoading } = useAuth()
```

**useRooms()**
```tsx
const { rooms, isLoading } = useRooms()
const { room } = useRoom(roomId)
```

**useBookings()**
```tsx
const { bookings, isLoading } = useMyBookings()
const { mutateAsync: createBooking } = useCreateBooking()
const { mutateAsync: cancelBooking } = useCancelBooking()
```

## Langue

L'application est entièrement en français. Pour modifier la langue, veuillez traduire les fichiers individuels ou utiliser un système de gestion de traductions comme i18n.

## Déploiement

### Vercel (Recommandé)

```bash
# Connecter à Vercel
npm install -g vercel
vercel

# Ou via GitHub
git push origin main  # Vercel détectera et déploiera automatiquement
```

### Autre hébergement

```bash
# Construire la version de production
pnpm build

# Démarrer le serveur de production
pnpm start
```

## Dépannage

### "Failed to fetch" lors de la connexion

Assurez-vous que le backend API est en cours d'exécution sur `http://localhost:3000`.

### Authentification expirée

Les sessions sont gérées côté client. Un token expiré déconnectera automatiquement l'utilisateur.

### Pages non trouvées

Vérifiez que la structure des dossiers correspond à celle décrite ci-dessus.

## Support

Pour plus d'aide, consultez:
- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation shadcn/ui](https://ui.shadcn.com)
- [Documentation Tailwind CSS](https://tailwindcss.com)
