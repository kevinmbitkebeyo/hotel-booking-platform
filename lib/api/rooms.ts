import { apiClient } from './client'
import type {
  Room,
  RoomType,
  CreateRoomRequest,
  UpdateRoomRequest,
  AvailabilityRequest,
  AvailabilityResponse,
} from '../types'

export const roomsService = {
  async getRooms(): Promise<Room[]> {
    const response = await apiClient.get<Room[]>('/rooms')
    return response.data
  },

  async getRoomById(id: string): Promise<Room> {
    const response = await apiClient.get<Room>(`/rooms/${id}`)
    return response.data
  },

  async createRoom(data: CreateRoomRequest): Promise<Room> {
    const response = await apiClient.post<Room>('/rooms', data)
    return response.data
  },

  async updateRoom(id: string, data: UpdateRoomRequest): Promise<Room> {
    const response = await apiClient.put<Room>(`/rooms/${id}`, data)
    return response.data
  },

  async deleteRoom(id: string): Promise<void> {
    await apiClient.delete(`/rooms/${id}`)
  },

  async getRoomTypes(): Promise<RoomType[]> {
    const response = await apiClient.get<RoomType[]>('/room-types')
    return response.data
  },

  async createRoomType(data: { name: string; description: string }): Promise<RoomType> {
    const response = await apiClient.post<RoomType>('/room-types', data)
    return response.data
  },

  async checkAvailability(data: AvailabilityRequest): Promise<AvailabilityResponse> {
    const response = await apiClient.get<AvailabilityResponse>('/available', {
      params: data,
    })
    return response.data
  },
}
