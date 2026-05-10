'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateRoom, useUpdateRoom } from '@/hooks/useRooms'
import { Room } from '@/lib/types'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const roomSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères'),
  price: z.number().min(1, 'Le prix doit être au moins 1'),
  capacity: z.number().min(1, 'La capacité doit être au moins 1'),
  roomTypeId: z.string().min(1, 'Le type de chambre est obligatoire'),
  amenities: z.string(),
})

type RoomFormValues = z.infer<typeof roomSchema>

interface RoomFormDialogProps {
  room?: Room
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
}

export function RoomFormDialog({
  room,
  isOpen,
  onOpenChange,
  onSuccess,
}: RoomFormDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { createRoom } = useCreateRoom()
  const { updateRoom } = useUpdateRoom()

  const form = useForm<RoomFormValues>({
    resolver: zodResolver(roomSchema),
    defaultValues: room ? {
      name: room.name,
      description: room.description,
      price: room.price,
      capacity: room.capacity,
      roomTypeId: room.roomTypeId || '',
      amenities: room.amenities?.join(', ') || '',
    } : {},
  })

  const onSubmit = async (data: RoomFormValues) => {
    setIsLoading(true)
    try {
      const amenities = data.amenities
        .split(',')
        .map((a) => a.trim())
        .filter((a) => a.length > 0)

      if (room?.id) {
        await updateRoom.mutateAsync({
          id: room.id,
          data: {
            ...data,
            amenities,
          },
        })
        toast.success('Chambre mise à jour avec succès!')
      } else {
        await createRoom.mutateAsync({
          ...data,
          amenities,
        })
        toast.success('Chambre créée avec succès!')
        form.reset()
      }

      onOpenChange(false)
      onSuccess?.()
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Erreur lors de l\'opération'
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {room ? 'Modifier la chambre' : 'Créer une nouvelle chambre'}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom de la chambre</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Suite luxe..."
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Décrivez cette chambre..."
                      disabled={isLoading}
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                        min="1"
                        step="0.01"
                        disabled={isLoading}
                        {...field}
                        onChange={(e) => field.onChange(parseFloat(e.target.value))}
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
                        min="1"
                        disabled={isLoading}
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="roomTypeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type de chambre (ID)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="ID du type..."
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="amenities"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Équipements (séparés par des virgules)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="WiFi, Climatisation, Café..."
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Traitement...
                </>
              ) : (
                room ? 'Mettre à jour' : 'Créer'
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
