import { apiClient } from './client'
import type { Booking, CreateBookingRequest } from '../types'

export const bookingsService = {
  async createBooking(data: CreateBookingRequest): Promise<Booking> {
    const response = await apiClient.post<Booking>('/bookings', data)
    return response.data
  },

  async getMyBookings(): Promise<Booking[]> {
    const response = await apiClient.get<Booking[]>('/mine')
    return response.data
  },

  async getAllBookings(): Promise<Booking[]> {
    const response = await apiClient.get<Booking[]>('/bookings')
    return response.data
  },

  async cancelBooking(id: string): Promise<Booking> {
    const response = await apiClient.patch<Booking>(`/bookings/${id}/cancel`)
    return response.data
  },

  async payBooking(id: string): Promise<{ success: boolean; message: string }> {
    const response = await apiClient.post<{ success: boolean; message: string }>(
      `/bookings/${id}/pay`
    )
    return response.data
  },
}
