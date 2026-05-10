# LuxeStay - Référence API Frontend

## Vue d'ensemble

Cette documentation couvre l'intégration frontend avec le backend API LuxeStay. Tous les endpoints sont relatifs à `http://localhost:3000`.

## Structure d'authentification

### Flux d'authentification

1. L'utilisateur s'inscrit ou se connecte
2. Le serveur retourne un JWT token
3. Le token est stocké dans `localStorage` avec la clé `auth_token`
4. Tous les requêtes ultérieures incluent le header `Authorization: Bearer {token}`

### Service d'authentification (`lib/api/auth.ts`)

```typescript
// Inscription
export async function signup(data: SignupRequest): Promise<AuthResponse>

// Connexion
export async function signin(data: SigninRequest): Promise<AuthResponse>

// Récupérer le profil
export async function getProfile(): Promise<User>
```

### Hook d'authentification (`hooks/useAuth.ts`)

```typescript
export function useAuth() {
  return {
    user: User | null,
    isAuthenticated: boolean,
    isAdmin: boolean,
    isLoading: boolean,
  }
}
```

## Service Chambres

### Endpoints

#### GET `/rooms`
Récupère la liste de toutes les chambres disponibles.

**Réponse:**
```typescript
Room[]
```

#### GET `/rooms/:id`
Récupère les détails d'une chambre spécifique.

**Paramètres:**
- `id` (string): ID de la chambre

**Réponse:**
```typescript
Room
```

#### POST `/rooms` (Admin)
Crée une nouvelle chambre.

**Body:**
```typescript
{
  name: string
  description: string
  price: number
  capacity: number
  amenities: string[]
  roomTypeId: string
}
```

**Réponse:**
```typescript
Room
```

#### PUT `/rooms/:id` (Admin)
Met à jour une chambre existante.

**Body:**
```typescript
{
  name?: string
  description?: string
  price?: number
  capacity?: number
  amenities?: string[]
  roomTypeId?: string
}
```

**Réponse:**
```typescript
Room
```

#### DELETE `/rooms/:id` (Admin)
Supprime une chambre.

**Réponse:**
```typescript
{ message: string }
```

### Service Chambres (`lib/api/rooms.ts`)

```typescript
// Récupérer toutes les chambres
export async function getRooms(): Promise<Room[]>

// Récupérer une chambre
export async function getRoomById(id: string): Promise<Room>

// Créer une chambre (admin)
export async function createRoom(data: CreateRoomRequest): Promise<Room>

// Mettre à jour une chambre (admin)
export async function updateRoom(id: string, data: UpdateRoomRequest): Promise<Room>

// Supprimer une chambre (admin)
export async function deleteRoom(id: string): Promise<{ message: string }>

// Vérifier la disponibilité
export async function checkAvailability(data: AvailabilityRequest): Promise<AvailabilityResponse>
```

### Hook Chambres (`hooks/useRooms.ts`)

```typescript
// Récupérer toutes les chambres
export function useRooms() {
  return { rooms: Room[], isLoading: boolean }
}

// Récupérer une chambre
export function useRoom(id: string) {
  return { room: Room, isLoading: boolean }
}

// Créer une chambre
export function useCreateRoom() {
  return {
    mutateAsync: (data: CreateRoomRequest) => Promise<Room>,
    isPending: boolean
  }
}

// Mettre à jour une chambre
export function useUpdateRoom() {
  return {
    mutateAsync: ({ id, data }) => Promise<Room>,
    isPending: boolean
  }
}

// Supprimer une chambre
export function useDeleteRoom() {
  return {
    mutateAsync: (id: string) => Promise<void>,
    isPending: boolean
  }
}

// Vérifier la disponibilité
export function useCheckAvailability() {
  return {
    checkAvailability: (data: AvailabilityRequest) => Promise<boolean>,
    isChecking: boolean
  }
}
```

## Service Réservations

### Endpoints

#### POST `/bookings`
Crée une nouvelle réservation.

**Body:**
```typescript
{
  roomId: string
  checkInDate: string  // ISO 8601 format
  checkOutDate: string // ISO 8601 format
  numGuests: number
  totalPrice: number
}
```

**Réponse:**
```typescript
Booking
```

#### GET `/bookings/mine`
Récupère les réservations de l'utilisateur connecté.

**Réponse:**
```typescript
Booking[]
```

#### GET `/bookings` (Admin)
Récupère toutes les réservations.

**Réponse:**
```typescript
Booking[]
```

#### GET `/bookings/available`
Récupère les chambres disponibles pour une période.

**Query Parameters:**
- `checkInDate` (string): Date d'arrivée
- `checkOutDate` (string): Date de départ

**Réponse:**
```typescript
Room[]
```

#### PATCH `/bookings/:id/cancel`
Annule une réservation.

**Réponse:**
```typescript
Booking
```

#### POST `/pay/:id`
Effectue le paiement d'une réservation.

**Body:**
```typescript
{
  paymentMethod: string
  amount: number
}
```

**Réponse:**
```typescript
{ success: boolean, message: string }
```

### Service Réservations (`lib/api/bookings.ts`)

```typescript
// Créer une réservation
export async function createBooking(data: CreateBookingRequest): Promise<Booking>

// Récupérer mes réservations
export async function getMyBookings(): Promise<Booking[]>

// Récupérer toutes les réservations (admin)
export async function getAllBookings(): Promise<Booking[]>

// Annuler une réservation
export async function cancelBooking(id: string): Promise<Booking>

// Effectuer un paiement
export async function payBooking(id: string): Promise<{ success: boolean }>
```

### Hooks Réservations (`hooks/useBookings.ts`)

```typescript
// Récupérer mes réservations
export function useMyBookings() {
  return { bookings: Booking[], isLoading: boolean, refetch: () => void }
}

// Récupérer toutes les réservations (admin)
export function useAllBookings() {
  return { bookings: Booking[], isLoading: boolean, refetch: () => void }
}

// Créer une réservation
export function useCreateBooking() {
  return {
    mutateAsync: (data: CreateBookingRequest) => Promise<Booking>,
    isPending: boolean
  }
}

// Annuler une réservation
export function useCancelBooking() {
  return {
    mutateAsync: (id: string) => Promise<Booking>,
    isPending: boolean
  }
}

// Effectuer un paiement
export function usePayBooking() {
  return {
    mutateAsync: (id: string) => Promise<any>,
    isPending: boolean
  }
}
```

## Gestion des erreurs

Tous les services enveloppent les appels API et gèrent les erreurs. Les erreurs sont propagées avec un message descriptif:

```typescript
try {
  const result = await bookingsService.createBooking(data)
} catch (error: any) {
  const message = error?.response?.data?.message || 'Une erreur est survenue'
  toast.error(message)
}
```

## Formats de données

### ISO 8601 Dates
Les dates doivent être au format ISO 8601:
- Format: `YYYY-MM-DDTHH:mm:ss.sssZ`
- Exemple: `2024-02-15T10:30:00.000Z`

Pour les input HTML date:
```typescript
const dateString = '2024-02-15' // Converti en ISO: 2024-02-15T00:00:00.000Z
```

### Statuts de réservation
- `pending` - En attente de confirmation
- `confirmed` - Confirmée
- `cancelled` - Annulée

### Statuts de paiement
- `unpaid` - Non payée
- `paid` - Payée

## Rate Limiting et Pagination

Actuellement, l'API n'implémente pas de pagination. Les endpoints retournent tous les résultats.

Pour les futures améliorations, les endpoints supporteront:
- Query parameters: `page`, `limit`, `sort`
- Réponse paginated:
```typescript
{
  data: T[]
  total: number
  page: number
  limit: number
}
```

## Exemples d'utilisation

### Créer une réservation

```tsx
import { useCreateBooking } from '@/hooks/useBookings'

export function BookingForm() {
  const { mutateAsync: createBooking } = useCreateBooking()

  const handleSubmit = async (formData) => {
    try {
      const booking = await createBooking({
        roomId: '123',
        checkInDate: '2024-02-15',
        checkOutDate: '2024-02-20',
        numGuests: 2,
        totalPrice: 500,
      })
      toast.success('Réservation créée!')
    } catch (error: any) {
      toast.error(error?.response?.data?.message)
    }
  }

  return <form onSubmit={handleSubmit}>...</form>
}
```

### Récupérer et afficher les chambres

```tsx
import { useRooms } from '@/hooks/useRooms'

export function RoomList() {
  const { rooms, isLoading } = useRooms()

  if (isLoading) return <Loading />

  return (
    <div>
      {rooms.map((room) => (
        <RoomCard key={room.id} room={room} />
      ))}
    </div>
  )
}
```

### Gérer les informations utilisateur

```tsx
import { useAuth } from '@/hooks/useAuth'

export function UserMenu() {
  const { user, isAuthenticated, isAdmin } = useAuth()

  if (!isAuthenticated) return <LoginButton />

  return (
    <div>
      <p>Bienvenue, {user?.name}</p>
      {isAdmin && <AdminLink />}
    </div>
  )
}
```

## Statuts HTTP attendus

- `200` - Succès
- `201` - Créé
- `204` - Pas de contenu
- `400` - Mauvaise requête
- `401` - Non authentifié
- `403` - Non autorisé
- `404` - Non trouvé
- `500` - Erreur serveur

## CORS et Sécurité

- Les credentials sont inclus par défaut
- Les cookies sont supportés
- L'en-tête `Authorization` est automatiquement défini pour les requêtes authentifiées

## Temps d'expiration des tokens

Les tokens JWT n'ont pas de temps d'expiration spécifié actuellement. Si un token expire:
1. L'API retourne `401 Unauthorized`
2. L'intercepteur redirige vers `/login`
3. L'utilisateur doit se reconnecter
