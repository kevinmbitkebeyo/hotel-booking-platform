'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  authService,
  bookingService,
  paymentService,
  roomService,
  roomTypeService,
} from '@/lib/api/services';
import {
  CreateBookingPayload,
  CreateRoomPayload,
  SigninPayload,
  SignupPayload,
  UpdateRoomPayload,
} from '@/types';
import { useToast } from '@/hooks/use-toast';

export const useAuth = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const signupMutation = useMutation({
    mutationFn: (payload: SignupPayload) => authService.signup(payload),
    onSuccess: () => {
      toast({ title: 'Account created successfully' });
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Signup failed',
        description: error.response?.data?.message || 'An error occurred',
        variant: 'destructive',
      });
    },
  });

  const signinMutation = useMutation({
    mutationFn: (payload: SigninPayload) => authService.signin(payload),
    onSuccess: () => {
      toast({ title: 'Signed in successfully' });
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Signin failed',
        description: error.response?.data?.message || 'Invalid credentials',
        variant: 'destructive',
      });
    },
  });

  const profileQuery = useQuery({
    queryKey: ['auth', 'profile'],
    queryFn: () => authService.getProfile(),
    retry: false,
  });

  return {
    signup: signupMutation,
    signin: signinMutation,
    profile: profileQuery,
  };
};

export const useRooms = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const allRoomsQuery = useQuery({
    queryKey: ['rooms'],
    queryFn: () => roomService.getAllRooms(),
  });

  const roomByIdQuery = (id: string) => {
    return useQuery({
      queryKey: ['rooms', id],
      queryFn: () => roomService.getRoomById(id),
      enabled: !!id,
    });
  };

  const createRoomMutation = useMutation({
    mutationFn: (payload: CreateRoomPayload) => roomService.createRoom(payload),
    onSuccess: () => {
      toast({ title: 'Room created successfully' });
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to create room',
        description: error.response?.data?.message,
        variant: 'destructive',
      });
    },
  });

  const updateRoomMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateRoomPayload }) =>
      roomService.updateRoom(id, payload),
    onSuccess: () => {
      toast({ title: 'Room updated successfully' });
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to update room',
        description: error.response?.data?.message,
        variant: 'destructive',
      });
    },
  });

  const deleteRoomMutation = useMutation({
    mutationFn: (id: string) => roomService.deleteRoom(id),
    onSuccess: () => {
      toast({ title: 'Room deleted successfully' });
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to delete room',
        description: error.response?.data?.message,
        variant: 'destructive',
      });
    },
  });

  return {
    allRooms: allRoomsQuery,
    roomById: roomByIdQuery,
    createRoom: createRoomMutation,
    updateRoom: updateRoomMutation,
    deleteRoom: deleteRoomMutation,
  };
};

export const useRoomTypes = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const allRoomTypesQuery = useQuery({
    queryKey: ['room-types'],
    queryFn: () => roomTypeService.getAllRoomTypes(),
  });

  const createRoomTypeMutation = useMutation({
    mutationFn: (payload: Omit<any, 'id' | 'createdAt' | 'updatedAt'>) =>
      roomTypeService.createRoomType(payload),
    onSuccess: () => {
      toast({ title: 'Room type created successfully' });
      queryClient.invalidateQueries({ queryKey: ['room-types'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to create room type',
        description: error.response?.data?.message,
        variant: 'destructive',
      });
    },
  });

  return {
    allRoomTypes: allRoomTypesQuery,
    createRoomType: createRoomTypeMutation,
  };
};

export const useBookings = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const availableRoomsQuery = (checkIn: string, checkOut: string, guests: number) => {
    return useQuery({
      queryKey: ['bookings', 'available', checkIn, checkOut, guests],
      queryFn: () => bookingService.getAvailableRooms(checkIn, checkOut, guests),
      enabled: !!checkIn && !!checkOut && guests > 0,
    });
  };

  const userBookingsQuery = useQuery({
    queryKey: ['bookings', 'mine'],
    queryFn: () => bookingService.getUserBookings(),
  });

  const allBookingsQuery = useQuery({
    queryKey: ['bookings'],
    queryFn: () => bookingService.getAllBookings(),
  });

  const createBookingMutation = useMutation({
    mutationFn: (payload: CreateBookingPayload) => bookingService.createBooking(payload),
    onSuccess: () => {
      toast({ title: 'Booking created successfully' });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to create booking',
        description: error.response?.data?.message,
        variant: 'destructive',
      });
    },
  });

  const cancelBookingMutation = useMutation({
    mutationFn: (id: string) => bookingService.cancelBooking(id),
    onSuccess: () => {
      toast({ title: 'Booking cancelled successfully' });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to cancel booking',
        description: error.response?.data?.message,
        variant: 'destructive',
      });
    },
  });

  return {
    availableRooms: availableRoomsQuery,
    userBookings: userBookingsQuery,
    allBookings: allBookingsQuery,
    createBooking: createBookingMutation,
    cancelBooking: cancelBookingMutation,
  };
};

export const usePayment = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const processPaymentMutation = useMutation({
    mutationFn: ({ bookingId, payload }: { bookingId: string; payload: any }) =>
      paymentService.processPayment(bookingId, payload),
    onSuccess: () => {
      toast({ title: 'Payment processed successfully' });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Payment failed',
        description: error.response?.data?.message,
        variant: 'destructive',
      });
    },
  });

  return {
    processPayment: processPaymentMutation,
  };
};
