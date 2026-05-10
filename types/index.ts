// Auth Types
export interface AuthResponse {
  token: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
}

export interface SigninPayload {
  email: string;
  password: string;
}

// Room Types
export interface RoomType {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  maxGuests: number;
  amenities: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Room {
  id: string;
  roomNumber: string;
  roomTypeId: string;
  roomType?: RoomType;
  floor: number;
  status: 'available' | 'occupied' | 'maintenance';
  price: number;
  images: string[];
  description: string;
  amenities: string[];
  maxGuests: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRoomPayload {
  roomNumber: string;
  roomTypeId: string;
  floor: number;
  price: number;
  images: string[];
  description: string;
  amenities: string[];
  maxGuests: number;
}

export interface UpdateRoomPayload {
  roomNumber?: string;
  floor?: number;
  price?: number;
  images?: string[];
  description?: string;
  amenities?: string[];
  maxGuests?: number;
}

// Booking Types
export interface Booking {
  id: string;
  userId: string;
  roomId: string;
  room?: Room;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'unpaid' | 'paid';
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingPayload {
  roomId: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
}

export interface AvailableRoom {
  id: string;
  roomNumber: string;
  floor: number;
  price: number;
  roomType: RoomType;
  images: string[];
  amenities: string[];
  maxGuests: number;
  description: string;
}

// Payment Types
export interface PaymentPayload {
  bookingId: string;
  amount: number;
  paymentMethod: 'card' | 'bank_transfer';
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  message: string;
}

// API Response Wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}
