'use client'

import React from "react"

import Link from 'next/link'
import Image from 'next/image'
import { Room } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, Wifi, Wind, Coffee } from 'lucide-react'
import { motion } from 'framer-motion'

interface RoomCardProps {
  room: Room
  href?: string
}

export function RoomCard({ room, href = `/rooms/${room.id}` }: RoomCardProps) {
  const amenityIcons: Record<string, React.ReactNode> = {
    wifi: <Wifi className="h-4 w-4" />,
    ac: <Wind className="h-4 w-4" />,
    coffee: <Coffee className="h-4 w-4" />,
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group rounded-lg border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        {room.images && room.images.length > 0 ? (
          <Image
            src={room.images[0] || "/placeholder.svg"}
            alt={room.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary/10 to-accent/10">
            <span className="text-muted-foreground text-sm">Aucune image disponible</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col p-4">
        {/* Header */}
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-lg font-semibold text-card-foreground">{room.name}</h3>
          {room.roomType && (
            <Badge variant="secondary" className="text-xs">
              {room.roomType.name}
            </Badge>
          )}
        </div>

        {/* Description */}
        <p className="mb-3 text-sm text-foreground/60 line-clamp-2">
          {room.description}
        </p>

        {/* Amenities */}
        {room.amenities && room.amenities.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {room.amenities.slice(0, 3).map((amenity) => (
              <div
                key={amenity}
                className="inline-flex items-center gap-1 rounded-full bg-secondary/50 px-2 py-1"
              >
                {amenityIcons[amenity.toLowerCase()] || null}
                <span className="text-xs text-foreground/70">{amenity}</span>
              </div>
            ))}
            {room.amenities.length > 3 && (
              <span className="text-xs text-foreground/50">+{room.amenities.length - 3}</span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border pt-3 mt-auto">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-primary">${room.price}</span>
              <span className="text-sm text-foreground/60">/nuit</span>
            </div>
            <div className="flex items-center gap-1 mt-1 text-sm text-foreground/70">
              <Users className="h-4 w-4" />
              <span>{room.capacity} personne{room.capacity > 1 ? 's' : ''}</span>
            </div>
          </div>
          <Button size="sm" asChild>
            <Link href={href}>Voir les détails</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
