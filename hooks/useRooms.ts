'use client'

import { useCallback } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { roomsService } from '@/lib/api/rooms'
import type {
  Room,
  RoomType,
  CreateRoomRequest,
  UpdateRoomRequest,
  AvailabilityRequest,
} from '@/lib/types'

export function useRooms() {
  const { data: rooms = [], isLoading } = useQuery({
    queryKey: ['rooms'],
    queryFn: () => roomsService.getRooms(),
  })

  return { rooms, isLoading }
}

export function useRoom(id: string | undefined) {
  const { data: room, isLoading } = useQuery({
    queryKey: ['rooms', id],
    queryFn: () => (id ? roomsService.getRoomById(id) : Promise.reject()),
    enabled: !!id,
  })

  return { room, isLoading }
}

export function useRoomTypes() {
  const { data: roomTypes = [], isLoading } = useQuery({
    queryKey: ['room-types'],
    queryFn: () => roomsService.getRoomTypes(),
  })

  return { roomTypes, isLoading }
}

export function useCreateRoom() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (data: CreateRoomRequest) => roomsService.createRoom(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] })
    },
  })

  return mutation
}

export function useUpdateRoom() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateRoomRequest }) =>
      roomsService.updateRoom(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] })
    },
  })

  return mutation
}

export function useDeleteRoom() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (id: string) => roomsService.deleteRoom(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] })
    },
  })

  return mutation
}

export function useCheckAvailability() {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data: AvailabilityRequest) => roomsService.checkAvailability(data),
  })

  const checkAvailability = useCallback(
    async (data: AvailabilityRequest) => {
      try {
        const result = await mutateAsync(data)
        return result.available
      } catch {
        return false
      }
    },
    [mutateAsync]
  )

  return { checkAvailability, isChecking: isPending }
}
