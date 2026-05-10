'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useCreateRoom, useRoomTypes } from '@/hooks/useRooms'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Skeleton } from '@/components/ui/skeleton'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { useEffect, useState } from 'react'
import { ArrowLeft, Plus, X } from 'lucide-react'
import Link from 'next/link'

const roomSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères'),
  price: z.coerce.number().min(0, 'Le prix doit être positif'),
  capacity: z.coerce.number().min(1, 'La capacité doit être au moins 1'),
  roomTypeId: z.string().min(1, 'Le type de chambre est obligatoire'),
  amenities: z.array(z.string()),
})

type RoomFormData = z.infer<typeof roomSchema>

export default function NewRoomPage() {
  const router = useRouter()
  const { isAdmin, isLoading: authLoading } = useAuth()
  const { roomTypes, isLoading: typesLoading } = useRoomTypes()
  const { mutateAsync: createRoom, isPending } = useCreateRoom()
  const [amenityInput, setAmenityInput] = useState('')

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      router.push('/')
    }
  }, [authLoading, isAdmin, router])

  const form = useForm<RoomFormData>({
    resolver: zodResolver(roomSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      capacity: 1,
      roomTypeId: '',
      amenities: [],
    },
  })

  const handleAddAmenity = () => {
    if (amenityInput.trim()) {
      const currentAmenities = form.getValues('amenities')
      form.setValue('amenities', [...currentAmenities, amenityInput.trim()])
      setAmenityInput('')
    }
  }

  const handleRemoveAmenity = (index: number) => {
    const currentAmenities = form.getValues('amenities')
    form.setValue(
      'amenities',
      currentAmenities.filter((_, i) => i !== index)
    )
  }

  const onSubmit = async (data: RoomFormData) => {
    try {
      await createRoom(data)
      toast.success('Chambre créée avec succès!')
      router.push('/admin/rooms')
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Échec de la création de la chambre')
    }
  }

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
          <Link
            href="/admin/rooms"
            className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground mb-6 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux chambres
          </Link>
          <h1 className="text-4xl font-bold text-foreground">Créer une nouvelle chambre</h1>
          <p className="text-foreground/60 mt-2">Ajoutez une nouvelle chambre à votre inventaire</p>
        </motion.div>

        {/* Form */}
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-6 sm:p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom de la chambre</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Chambre déluxe avec vue sur mer"
                          disabled={isPending}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Décrivez les caractéristiques et l'ambiance de la chambre..."
                          rows={4}
                          disabled={isPending}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Price and Capacity */}
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Prix par nuit ($)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="199"
                            disabled={isPending}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="capacity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Capacité (personnes)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="2"
                            disabled={isPending}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Room Type */}
                <FormField
                  control={form.control}
                  name="roomTypeId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type de chambre</FormLabel>
                      {typesLoading ? (
                        <Skeleton className="h-10" />
                      ) : (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger disabled={isPending || typesLoading}>
                              <SelectValue placeholder="Sélectionnez un type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {roomTypes?.map((type) => (
                              <SelectItem key={type.id} value={type.id}>
                                {type.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Amenities */}
                <div>
                  <FormLabel>Équipements</FormLabel>
                  <div className="flex gap-2 mb-3">
                    <Input
                      placeholder="Ex: WiFi, Climatisation, etc."
                      value={amenityInput}
                      onChange={(e) => setAmenityInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          handleAddAmenity()
                        }
                      }}
                      disabled={isPending}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAddAmenity}
                      disabled={isPending}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  {form.watch('amenities').length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {form.watch('amenities').map((amenity, index) => (
                        <div
                          key={index}
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                        >
                          {amenity}
                          <button
                            type="button"
                            onClick={() => handleRemoveAmenity(index)}
                            disabled={isPending}
                            className="hover:opacity-70 transition"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isPending}
                  >
                    {isPending ? 'Création en cours...' : 'Créer la chambre'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={() => router.push('/admin/rooms')}
                    disabled={isPending}
                  >
                    Annuler
                  </Button>
                </div>
              </form>
            </Form>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
