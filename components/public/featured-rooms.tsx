'use client'

import { useRooms } from '@/hooks/useRooms'
import { RoomCard } from '@/components/rooms/room-card'
import { Skeleton } from '@/components/ui/skeleton'
import { motion } from 'framer-motion'

export function FeaturedRooms() {
  const { rooms, isLoading } = useRooms()

  const featuredRooms = rooms.slice(0, 3)

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Chambres vedettes
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Des hébergements de luxe sélectionnés pour la pause parfaite
          </p>
        </motion.div>

        {/* Rooms Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-96 rounded-lg" />
            ))}
          </div>
        ) : rooms.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {featuredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <RoomCard room={room} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <p className="text-foreground/60">Aucune chambre disponible pour le moment</p>
          </div>
        )}
      </div>
    </section>
  )
}
