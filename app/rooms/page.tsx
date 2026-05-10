'use client'

import { Metadata } from 'next'
import { PublicHeader } from '@/components/public/header'
import { Footer } from '@/components/public/footer'
import { RoomCard } from '@/components/rooms/room-card'
import { useRooms } from '@/hooks/useRooms'
import { Skeleton } from '@/components/ui/skeleton'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function RoomsPage() {
  const { rooms, isLoading } = useRooms()
  const [sortBy, setSortBy] = useState<string>('featured')

  const sortedRooms = [...rooms].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'capacity':
        return b.capacity - a.capacity
      default:
        return 0
    }
  })

  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      
      <main className="flex-1">
        {/* Header Section */}
        <section className="border-b border-border bg-secondary/30 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nos chambres
            </h1>
            <p className="text-lg text-foreground/60">
              Explorez notre collection d'hébergements premium
            </p>
          </div>
        </section>

        {/* Filters & Sorting */}
        <section className="border-b border-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-foreground/60">
                  {sortedRooms.length} chambre{sortedRooms.length > 1 ? 's' : ''} affichée{sortedRooms.length > 1 ? 's' : ''}
                </p>
              </div>
              <div className="w-full sm:w-48">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Trier par" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">En vedette</SelectItem>
                    <SelectItem value="price-low">Prix: Du moins au plus cher</SelectItem>
                    <SelectItem value="price-high">Prix: Du plus au moins cher</SelectItem>
                    <SelectItem value="capacity">Capacité: Grande à petite</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </section>

        {/* Rooms Grid */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-96 rounded-lg" />
                ))}
              </div>
            ) : sortedRooms.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                {sortedRooms.map((room, index) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                  >
                    <RoomCard room={room} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-foreground/60 mb-4">No rooms available</p>
                <Button asChild>
                  <a href="/">Back to Home</a>
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
