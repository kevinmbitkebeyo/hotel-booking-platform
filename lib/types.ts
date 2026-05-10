// Authentication
export interface SignupRequest {
  email: string
  password: string
  name: string
}

export interface SigninRequest {
  username: string
  password: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface User {
  id: string
  email: string
  name: string
  role: 'guest' | 'admin'
  createdAt: string
}

// Room Types
export interface RoomType {
  id: string
  name: string
  description: string
}

// Rooms
export interface Room {
  id: string
  name: string
  description: string
  price: number
  capacity: number
  amenities: string[]
  images: string[]
  roomTypeId: string
  roomType?: RoomType
  createdAt: string
}

export interface CreateRoomRequest {
  name: string
  description: string
  price: number
  capacity: number
  amenities: string[]
  roomTypeId: string
  images?: string[]
}

export interface UpdateRoomRequest extends Partial<CreateRoomRequest> {}

// Bookings
export interface Booking {
  id: string
  userId: string
  roomId: string
  room?: Room
  checkInDate: string
  checkOutDate: string
  numGuests: number
  totalPrice: number
  status: 'pending' | 'confirmed' | 'cancelled'
  paymentStatus: 'unpaid' | 'paid'
  createdAt: string
}

export interface CreateBookingRequest {
  roomId: string
  checkInDate: string
  checkOutDate: string
  numGuests: number
  totalPrice: number
}

export interface AvailabilityRequest {
  roomId: string
  checkIn: string
  checkOut: string
}

export interface AvailabilityResponse {
  available: boolean
  message: string
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}
