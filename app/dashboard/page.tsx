// useEffect(() => {
//   if (!authLoading && !isAuthenticated) {
//     router.push('/login')
//   }
// }, [authLoading, isAuthenticated, router])

'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useMyBookings } from '@/hooks/useBookings'
import { useRooms } from '@/hooks/useRooms'
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Calendar, Home, User, BookOpen } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function DashboardPage() {
  const router = useRouter()
  const { user, isLoading: authLoading, isAuthenticated } = useAuth()
  const { bookings, isLoading: bookingsLoading } = useMyBookings()
  const { rooms } = useRooms()



  if (authLoading) {
    return (
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar />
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

  if (!isAuthenticated) {
    return null
  }

  const stats = [
    {
      icon: Calendar,
      label: 'Réservations totales',
      value: bookings.length,
      color: 'text-blue-500',
    },
    {
      icon: Home,
      label: 'Chambres disponibles',
      value: rooms.length,
      color: 'text-green-500',
    },
    {
      icon: BookOpen,
      label: 'Confirmées',
      value: bookings.filter((b) => b.status === 'confirmed').length,
      color: 'text-primary',
    },
    {
      icon: User,
      label: 'En attente',
      value: bookings.filter((b) => b.status === 'pending').length,
      color: 'text-yellow-500',
    },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="flex-1 p-4 sm:p-8 md:ml-0">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-foreground">Bienvenue, {user?.name}!</h1>
          <p className="text-foreground/60 mt-2">Voici ce qui se passe avec vos réservations</p>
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
                    <div className={`p-3 rounded-lg bg-primary/10`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Recent Bookings */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Réservations récentes</h2>
            <Button asChild>
              <Link href="/dashboard/bookings">Voir tout</Link>
            </Button>
          </div>

          {bookingsLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20" />
              ))}
            </div>
          ) : bookings.length > 0 ? (
            <div className="space-y-2">
              {bookings.slice(0, 5).map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                >
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{booking.room?.name || 'Room'}</p>
                        <p className="text-sm text-foreground/60">
                          {booking.checkInDate} to {booking.checkOutDate}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">${booking.totalPrice}</p>
                        <p
                          className={`text-xs px-2 py-1 rounded-full text-white ${
                            booking.status === 'confirmed'
                              ? 'bg-green-500'
                              : booking.status === 'pending'
                                ? 'bg-yellow-500'
                                : 'bg-red-500'
                          }`}
                        >
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <Calendar className="h-12 w-12 text-foreground/20 mx-auto mb-4" />
              <p className="text-foreground/60 mb-4">Aucune réservation pour le moment</p>
              <Button asChild>
                <Link href="/rooms">Réserver une chambre</Link>
              </Button>
            </Card>
          )}
        </motion.div>
      </main>
    </div>
  )
}
