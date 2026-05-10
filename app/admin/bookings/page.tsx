'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useAllBookings } from '@/hooks/useBookings'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function AdminBookingsPage() {
  const router = useRouter()
  const { isAdmin, isLoading: authLoading } = useAuth()
  const { bookings, isLoading } = useAllBookings()

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      router.push('/')
    }
  }, [authLoading, isAdmin, router])

  if (authLoading) {
    return (
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <main className="flex-1 p-8">
          <Skeleton className="h-12 w-48 mb-8" />
          <Skeleton className="h-96" />
        </main>
      </div>
    )
  }

  if (!isAdmin) {
    return null
  }

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.status === 'confirmed').length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
    paid: bookings.filter((b) => b.paymentStatus === 'paid').length,
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 p-4 sm:p-8">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-foreground">Bookings Management</h1>
          <p className="text-foreground/60 mt-2">Monitor and manage all guest bookings</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {[
            { label: 'Total', value: stats.total, color: 'bg-blue-500/10 text-blue-500' },
            { label: 'Confirmed', value: stats.confirmed, color: 'bg-green-500/10 text-green-500' },
            { label: 'Pending', value: stats.pending, color: 'bg-yellow-500/10 text-yellow-500' },
            { label: 'Cancelled', value: stats.cancelled, color: 'bg-red-500/10 text-red-500' },
            { label: 'Paid', value: stats.paid, color: 'bg-primary/10 text-primary' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.05 }}
            >
              <Card className="p-4">
                <p className="text-sm text-foreground/60 mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card>
            {isLoading ? (
              <div className="p-6">
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-12" />
                  ))}
                </div>
              </div>
            ) : bookings.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Guest</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead>Check-In</TableHead>
                      <TableHead>Check-Out</TableHead>
                      <TableHead>Guests</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Payment</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell className="font-semibold">Guest</TableCell>
                        <TableCell>{booking.room?.name || 'N/A'}</TableCell>
                        <TableCell>{booking.checkInDate}</TableCell>
                        <TableCell>{booking.checkOutDate}</TableCell>
                        <TableCell>{booking.numGuests}</TableCell>
                        <TableCell className="font-bold text-primary">${booking.totalPrice}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              booking.status === 'confirmed'
                                ? 'default'
                                : booking.status === 'pending'
                                  ? 'secondary'
                                  : 'destructive'
                            }
                          >
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              booking.paymentStatus === 'paid' ? 'default' : 'secondary'
                            }
                          >
                            {booking.paymentStatus}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <p className="text-foreground/60">No bookings found</p>
              </div>
            )}
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
