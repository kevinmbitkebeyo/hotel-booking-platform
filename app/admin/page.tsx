'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useAllBookings } from '@/hooks/useBookings'
import { useRooms } from '@/hooks/useRooms'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { BarChart3, DollarSign, Home, Calendar } from 'lucide-react'
import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function AdminDashboardPage() {
  const router = useRouter()
  const { isAdmin, isLoading: authLoading } = useAuth()
  const { bookings, isLoading: bookingsLoading } = useAllBookings()
  const { rooms, isLoading: roomsLoading } = useRooms()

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
          <div className="space-y-6">
            <Skeleton className="h-12 w-48" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-24" />
              ))}
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!isAdmin) {
    return null
  }

  const totalRevenue = bookings
    .filter((b) => b.paymentStatus === 'paid')
    .reduce((sum, b) => sum + b.totalPrice, 0)

  const stats = [
    {
      icon: Home,
      label: 'Chambres totales',
      value: rooms.length,
      color: 'bg-blue-500/10 text-blue-500',
    },
    {
      icon: Calendar,
      label: 'Réservations totales',
      value: bookings.length,
      color: 'bg-green-500/10 text-green-500',
    },
    {
      icon: DollarSign,
      label: 'Revenu total',
      value: `${totalRevenue.toLocaleString()} €`,
      color: 'bg-primary/10 text-primary',
    },
    {
      icon: BarChart3,
      label: 'Réservations en attente',
      value: bookings.filter((b) => b.status === 'pending').length,
      color: 'bg-yellow-500/10 text-yellow-500',
    },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 p-4 sm:p-8 md:ml-0">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-foreground">Tableau de bord administrateur</h1>
          <p className="text-foreground/60 mt-2">Aperçu des opérations hôtelières et des réservations</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.05 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-foreground/60 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Overview Tables */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Recent Bookings */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Réservations récentes</h2>
              <Calendar className="h-5 w-5 text-primary" />
            </div>

            {bookingsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.slice(0, 5).map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {booking.room?.name || 'Room'}
                      </p>
                      <p className="text-xs text-foreground/60">{booking.checkInDate}</p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full text-white ${
                        booking.status === 'confirmed'
                          ? 'bg-green-500'
                          : booking.status === 'pending'
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Room Status */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Room Summary</h2>
              <Home className="h-5 w-5 text-primary" />
            </div>

            {roomsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {rooms.slice(0, 5).map((room) => (
                  <div key={room.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="font-semibold text-foreground text-sm">{room.name}</p>
                      <p className="text-xs text-foreground/60">{room.capacity} guests</p>
                    </div>
                    <p className="font-bold text-primary">${room.price}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
