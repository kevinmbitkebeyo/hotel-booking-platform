'use client'

import { useCallback } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { bookingsService } from '@/lib/api/bookings'
import type { Booking, CreateBookingRequest } from '@/lib/types'

export function useMyBookings() {
  const { data: bookings = [], isLoading, refetch } = useQuery({
    queryKey: ['bookings/mine'],
    queryFn: () => bookingsService.getMyBookings(),
  })

  return { bookings, isLoading, refetch }
}

export function useAllBookings() {
  const { data: bookings = [], isLoading, refetch } = useQuery({
    queryKey: ['bookings'],
    queryFn: () => bookingsService.getAllBookings(),
  })

  return { bookings, isLoading, refetch }
}

export function useCreateBooking() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (data: CreateBookingRequest) => bookingsService.createBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings/mine'] })
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })

  return mutation
}

export function useCancelBooking() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (id: string) => bookingsService.cancelBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings/mine'] })
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })

  return mutation
}

export function usePayBooking() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (id: string) => bookingsService.payBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings/mine'] })
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })

  return mutation
}
