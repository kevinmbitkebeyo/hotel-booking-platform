# LuxeStay - Premium Hotel Reservation Platform

A production-grade hotel booking platform built with Next.js 16, React 19, TypeScript, and TailwindCSS. Features a modern luxury aesthetic with smooth animations, comprehensive role-based access, and seamless user experience.

## Features

### Public Website
- **Home Page** - Hero section with featured rooms and benefits showcase
- **Rooms Listing** - Browse all available rooms with filtering and sorting
- **Room Details** - Comprehensive room information with gallery and amenities
- **About Page** - Company story and values
- **Contact Page** - Professional contact form

### Authentication
- **Sign Up** - User registration with validation
- **Sign In** - Secure login flow
- **Profile Management** - User account settings and information
- **JWT Token Management** - Secure token-based authentication

### Client Dashboard
- **Overview** - Statistics and recent bookings at a glance
- **My Bookings** - View, manage, and cancel reservations
- **Payment Management** - Handle unpaid bookings
- **Profile Settings** - Update account information

### Admin Dashboard
- **Analytics Overview** - Key metrics and statistics
- **Room Management** - Create, edit, and delete room listings
- **Room Type Management** - Manage room categories
- **Booking Management** - View and monitor all reservations
- **Advanced Reporting** - Booking status and payment tracking

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19.2
- **Language**: TypeScript 5.7
- **Styling**: TailwindCSS 3.4 with custom design tokens
- **State Management**: TanStack React Query 5
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **UI Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Notifications**: Sonner Toast

## Project Structure

```
app/
├── page.tsx                 # Home page
├── login/                   # Login page
├── signup/                  # Signup page
├── rooms/                   # Rooms listing
│   └── [id]/               # Room details
├── about/                   # About page
├── contact/                 # Contact page
├── dashboard/              # Client dashboard
│   ├── page.tsx            # Dashboard home
│   ├── bookings/           # My bookings
│   └── profile/            # Profile settings
└── admin/                   # Admin dashboard
    ├── page.tsx            # Admin overview
    ├── rooms/              # Rooms management
    ├── bookings/           # Bookings management
    └── room-types/         # Room types management

components/
├── public/                  # Public site components
│   ├── header.tsx
│   ├── hero-section.tsx
│   ├── featured-rooms.tsx
│   ├── features-section.tsx
│   └── footer.tsx
├── auth/                    # Auth forms
│   ├── login-form.tsx
│   └── signup-form.tsx
├── dashboard/               # Dashboard components
│   └── dashboard-sidebar.tsx
├── admin/                   # Admin components
│   └── admin-sidebar.tsx
├── rooms/                   # Room components
│   └── room-card.tsx
└── ui/                      # shadcn/ui components

lib/
├── api/                     # API client & services
│   ├── client.ts
│   ├── auth.ts
│   ├── rooms.ts
│   └── bookings.ts
└── types.ts                 # TypeScript types

hooks/
├── useAuth.ts               # Authentication hook
├── useRooms.ts              # Rooms hooks
└── useBookings.ts           # Bookings hooks
```

## Getting Started

### Prerequisites
- Node.js 18+ (v20 recommended)
- pnpm (package manager)

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd luxestay
```

2. Install dependencies:
```bash
pnpm install
```

3. Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

4. Start the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Endpoints

### Authentication
- `POST /auth/signup` - Create new account
- `POST /auth/signin` - Login user
- `GET /auth/profile` - Get current user profile

### Rooms
- `GET /rooms` - List all rooms
- `GET /rooms/:id` - Get room details
- `POST /rooms` - Create room (admin only)
- `PUT /rooms/:id` - Update room (admin only)
- `DELETE /rooms/:id` - Delete room (admin only)

### Room Types
- `GET /room-types` - List room types
- `POST /room-types` - Create room type (admin only)

### Bookings
- `POST /bookings` - Create booking
- `GET /bookings` - List all bookings (admin only)
- `GET /bookings/mine` - Get user's bookings
- `GET /available` - Check room availability
- `PATCH /bookings/:id/cancel` - Cancel booking
- `POST /bookings/:id/pay` - Process payment

## Design System

### Color Palette
- **Primary**: Deep Forest Green (#3D6F4F)
- **Secondary**: Warm Beige (#E8D9C8)
- **Accent**: Gold (#D4AF37)
- **Neutrals**: Grays and off-whites with careful contrast

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Layout
- Mobile-first responsive design
- Flexbox for layouts
- CSS Grid for complex arrangements
- Smooth transitions and animations

## Authentication Flow

1. User signs up or logs in
2. JWT token is issued and stored in localStorage
3. Token is automatically attached to API requests via Axios interceptor
4. Protected routes redirect unauthenticated users to login
5. Admin routes verify user role before rendering

## Development

### Running Tests
```bash
pnpm test
```

### Building for Production
```bash
pnpm build
pnpm start
```

### Linting
```bash
pnpm lint
```

## Features in Detail

### Smart Form Validation
- React Hook Form with Zod schemas
- Real-time validation feedback
- Type-safe form values

### State Management
- React Query for server state
- Automatic cache invalidation
- Optimistic updates
- Built-in error handling

### Animations
- Framer Motion for smooth transitions
- Page animations on mount
- Hover effects on interactive elements
- Loading state indicators

### Accessibility
- Semantic HTML
- ARIA labels and attributes
- Keyboard navigation support
- Screen reader friendly

## Performance Optimizations

- Code splitting with Next.js
- Image optimization
- Query caching
- Lazy loading
- Font optimization

## Future Enhancements

- Payment gateway integration (Stripe)
- Email notifications
- Advanced search and filtering
- Review and ratings system
- Multi-language support
- Dark mode toggle
- Real-time availability updates
- Booking analytics dashboard

## Security Considerations

- JWT token-based authentication
- Secure token storage
- HTTPS enforced in production
- CORS headers configured
- Input validation on all forms
- SQL injection prevention (backend)
- XSS protection

## Support

For issues, questions, or suggestions, please open an issue in the repository.

## License

MIT License - Feel free to use this project for personal or commercial purposes.

---

Built with ❤️ for modern hotel booking experiences.
