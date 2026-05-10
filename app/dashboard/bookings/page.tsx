'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useMyBookings, useCancelBooking, usePayBooking } from '@/hooks/useBookings'
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Calendar, MapPin, Users, Trash2, CreditCard } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export default function BookingsPage() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading } = useAuth()
  const { bookings, isLoading, refetch } = useMyBookings()
  const { mutateAsync: cancelBooking, isPending: isCanceling } = useCancelBooking()
  const { mutateAsync: payBooking, isPending: isPaying } = usePayBooking()

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [authLoading, isAuthenticated, router])

  const handleCancel = async (bookingId: string) => {
    try {
      await cancelBooking(bookingId)
      await refetch()
      toast.success('Booking cancelled successfully')
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to cancel booking')
    }
  }

  const handlePay = async (bookingId: string) => {
    try {
      await payBooking(bookingId)
      await refetch()
      toast.success('Payment processed successfully')
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Payment failed')
    }
  }

  if (authLoading || isLoading) {
    return (
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar />
        <main className="flex-1 p-8">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-40" />
            ))}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="flex-1 p-4 sm:p-8">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-foreground">My Bookings</h1>
          <p className="text-foreground/60 mt-2">Manage and view all your hotel reservations</p>
        </motion.div>

        {/* Bookings List */}
        {bookings.length > 0 ? (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {bookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Room Info */}
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-4">
                        {booking.room?.name || 'Room Details'}
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-foreground/70">
                          <Calendar className="h-5 w-5 text-primary" />
                          <span>
                            {booking.checkInDate} to {booking.checkOutDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-foreground/70">
                          <Users className="h-5 w-5 text-primary" />
                          <span>{booking.numGuests} guests</span>
                        </div>
                        {booking.room?.name && (
                          <div className="flex items-center gap-3 text-foreground/70">
                            <MapPin className="h-5 w-5 text-primary" />
                            <span>{booking.room.name}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Status & Price */}
                    <div className="flex flex-col justify-between">
                      <div>
                        <p className="text-sm text-foreground/60 mb-2">Status</p>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                              booking.status === 'confirmed'
                                ? 'bg-green-500'
                                : booking.status === 'pending'
                                  ? 'bg-yellow-500'
                                  : 'bg-red-500'
                            }`}
                          >
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                              booking.paymentStatus === 'paid'
                                ? 'bg-green-500'
                                : 'bg-orange-500'
                            }`}
                          >
                            {booking.paymentStatus === 'paid' ? 'Paid' : 'Unpaid'}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-foreground/60 mb-2">Total Price</p>
                        <p className="text-3xl font-bold text-primary">${booking.totalPrice}</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 pt-6 border-t border-border">
                    {booking.paymentStatus === 'unpaid' && booking.status !== 'cancelled' && (
                      <Button
                        size="sm"
                        onClick={() => handlePay(booking.id)}
                        disabled={isPaying}
                      >
                        <CreditCard className="h-4 w-4 mr-2" />
                        Pay Now
                      </Button>
                    )}
                    {booking.status !== 'cancelled' && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="outline" className="text-destructive bg-transparent">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Cancel Booking
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to cancel this booking? This action cannot be
                            undone.
                          </AlertDialogDescription>
                          <div className="flex gap-3">
                            <AlertDialogCancel>No, Keep It</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleCancel(booking.id)}
                              disabled={isCanceling}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Yes, Cancel Booking
                            </AlertDialogAction>
                          </div>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <Card className="p-12 text-center">
            <Calendar className="h-16 w-16 text-foreground/20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Bookings Yet</h3>
            <p className="text-foreground/60 mb-6">
              You haven't made any bookings yet. Start exploring our rooms!
            </p>
            <Button asChild>
              <Link href="/rooms">Browse Rooms</Link>
            </Button>
          </Card>
        )}
      </main>
    </div>
  )
}
