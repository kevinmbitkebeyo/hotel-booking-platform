'use client'

import React from "react"

import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import { PublicHeader } from '@/components/public/header'
import { Footer } from '@/components/public/footer'
import { useRoom } from '@/hooks/useRooms'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Users, Wifi, Wind, Coffee, MapPin, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function RoomDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { room, isLoading } = useRoom(params.id as string)

  const amenityIcons: Record<string, React.ReactNode> = {
    wifi: <Wifi className="h-5 w-5" />,
    ac: <Wind className="h-5 w-5" />,
    coffee: <Coffee className="h-5 w-5" />,
  }

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <PublicHeader />
        <main className="flex-1 py-16 px-4">
          <div className="max-w-6xl mx-auto space-y-6">
            <Skeleton className="h-96 w-full rounded-lg" />
            <Skeleton className="h-32 w-full rounded-lg" />
            <Skeleton className="h-64 w-full rounded-lg" />
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!room) {
    return (
      <div className="flex flex-col min-h-screen">
        <PublicHeader />
        <main className="flex-1 flex items-center justify-center py-16 px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Chambre non trouvée</h1>
            <p className="text-foreground/60 mb-6">La chambre que vous recherchez n'existe pas.</p>
            <Button asChild>
              <Link href="/rooms">Retour aux chambres</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      
      <main className="flex-1">
        {/* Breadcrumb */}
        <nav className="border-b border-border px-4 py-4 bg-secondary/30">
          <div className="max-w-6xl mx-auto flex items-center gap-2 text-sm text-foreground/60">
            <Link href="/">Accueil</Link>
            <span>/</span>
            <Link href="/rooms">Chambres</Link>
            <span>/</span>
            <span className="text-foreground">{room.name}</span>
          </div>
        </nav>

        {/* Main Content */}
        <motion.div
          className="max-w-6xl mx-auto px-4 py-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Images & Info */}
            <div className="lg:col-span-2">
              {/* Main Image */}
              <div className="relative h-96 mb-6 rounded-lg overflow-hidden bg-muted">
                {room.images && room.images.length > 0 ? (
                  <Image
                    src={room.images[0] || "/placeholder.svg"}
                    alt={room.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <span className="text-muted-foreground">Aucune image disponible</span>
                  </div>
                )}
              </div>

              {/* Image Gallery */}
              {room.images && room.images.length > 1 && (
                <div className="grid grid-cols-3 gap-2 mb-8">
                  {room.images.slice(1, 4).map((image, index) => (
                    <div key={index} className="relative h-24 rounded overflow-hidden">
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`${room.name} ${index + 2}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Room Info */}
              <div className="space-y-8">
                {/* Title */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h1 className="text-4xl font-bold text-foreground">{room.name}</h1>
                    {room.roomType && (
                      <Badge variant="secondary" className="text-sm">
                        {room.roomType.name}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">À propos de cette chambre</h2>
                  <p className="text-foreground/70 leading-relaxed">{room.description}</p>
                </div>

                {/* Amenities */}
                {room.amenities && room.amenities.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-semibold text-foreground mb-4">Équipements</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {room.amenities.map((amenity) => (
                        <div
                          key={amenity}
                          className="flex items-center gap-3 p-3 rounded border border-border"
                        >
                          <div className="text-primary">
                            {amenityIcons[amenity.toLowerCase()] || <CheckCircle className="h-5 w-5" />}
                          </div>
                          <span className="text-foreground/80">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="sticky top-24 p-6">
                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-4xl font-bold text-primary">${room.price}</span>
                      <span className="text-foreground/60">/nuit</span>
                    </div>
                    <p className="text-sm text-foreground/70">Taxes incluses</p>
                  </div>

                  {/* Details */}
                  <div className="space-y-3 mb-6 pb-6 border-b border-border">
                    <div className="flex items-center gap-2 text-foreground/70">
                      <Users className="h-5 w-5 text-primary" />
                      <span>Accueille {room.capacity} personne{room.capacity > 1 ? 's' : ''}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <Button size="lg" className="w-full mb-3" asChild>
                    <Link href={`/dashboard?book=${room.id}`}>Réserver maintenant</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/login">Se connecter pour réserver</Link>
                  </Button>

                  {/* Info */}
                  <div className="mt-6 p-4 bg-secondary/50 rounded text-sm text-foreground/70">
                    <CheckCircle className="h-4 w-4 text-primary inline mr-2" />
                    Annulation gratuite jusqu'à 24 heures
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
