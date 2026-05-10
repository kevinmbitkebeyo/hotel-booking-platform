import { apiClient } from './client';
import {
  AuthResponse,
  Booking,
  CreateBookingPayload,
  CreateRoomPayload,
  PaymentPayload,
  PaymentResponse,
  Room,
  RoomType,
  SigninPayload,
  SignupPayload,
  UpdateRoomPayload,
  User,
  AvailableRoom,
} from '@/types';

// Auth Services
export const authService = {
  async signup(payload: SignupPayload) {
    const response = await apiClient.post<AuthResponse>('/auth/signup', payload);
    return response.data;
  },

  async signin(payload: SigninPayload) {
    const response = await apiClient.post<AuthResponse>('/auth/signin', payload);
    return response.data;
  },

  async getProfile() {
    const response = await apiClient.get<User>('/auth/profile');
    return response.data;
  },
};

// Room Services
export const roomService = {
  async getAllRooms(filters?: { checkIn?: string; checkOut?: string; guests?: number }) {
    const response = await apiClient.get<Room[]>('/rooms', { params: filters });
    return response.data;
  },

  async getRoomById(id: string) {
    const response = await apiClient.get<Room>(`/rooms/${id}`);
    return response.data;
  },

  async createRoom(payload: CreateRoomPayload) {
    const response = await apiClient.post<Room>('/rooms', payload);
    return response.data;
  },

  async updateRoom(id: string, payload: UpdateRoomPayload) {
    const response = await apiClient.put<Room>(`/rooms/${id}`, payload);
    return response.data;
  },

  async deleteRoom(id: string) {
    const response = await apiClient.delete(`/rooms/${id}`);
    return response.data;
  },
};

// Room Type Services
export const roomTypeService = {
  async getAllRoomTypes() {
    const response = await apiClient.get<RoomType[]>('/room-types');
    return response.data;
  },

  async createRoomType(payload: Omit<RoomType, 'id' | 'createdAt' | 'updatedAt'>) {
    const response = await apiClient.post<RoomType>('/room-types', payload);
    return response.data;
  },
};

// Booking Services
export const bookingService = {
  async createBooking(payload: CreateBookingPayload) {
    const response = await apiClient.post<Booking>('/bookings', payload);
    return response.data;
  },

  async getAvailableRooms(checkIn: string, checkOut: string, guests: number) {
    const response = await apiClient.get<AvailableRoom[]>('/bookings/available', {
      params: { checkIn, checkOut, guests },
    });
    return response.data;
  },

  async getUserBookings() {
    const response = await apiClient.get<Booking[]>('/bookings/mine');
    return response.data;
  },

  async cancelBooking(id: string) {
    const response = await apiClient.patch<Booking>(`/bookings/${id}/cancel`, {});
    return response.data;
  },

  async getAllBookings(filters?: { status?: string; page?: number; limit?: number }) {
    const response = await apiClient.get<Booking[]>('/bookings', { params: filters });
    return response.data;
  },
};

// Payment Services
export const paymentService = {
  async processPayment(bookingId: string, payload: Omit<PaymentPayload, 'bookingId'>) {
    const response = await apiClient.post<PaymentResponse>(`/bookings/pay/${bookingId}`, payload);
    return response.data;
  },
};
