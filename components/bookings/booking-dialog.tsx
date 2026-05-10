'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateBooking } from '@/hooks/useBookings'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const bookingSchema = z.object({
  checkInDate: z.string().min(1, 'La date d\'arrivée est obligatoire'),
  checkOutDate: z.string().min(1, 'La date de départ est obligatoire'),
  numGuests: z.number().min(1, 'Le nombre d\'invités doit être au moins 1'),
}).refine((data) => new Date(data.checkOutDate) > new Date(data.checkInDate), {
  message: 'La date de départ doit être après la date d\'arrivée',
  path: ['checkOutDate'],
})

type BookingFormValues = z.infer<typeof bookingSchema>

interface BookingDialogProps {
  roomId: string
  roomPrice: number
  roomName: string
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export function BookingDialog({
  roomId,
  roomPrice,
  roomName,
  isOpen,
  onOpenChange,
}: BookingDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { createBooking } = useCreateBooking()

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
  })

  const onSubmit = async (data: BookingFormValues) => {
    setIsLoading(true)
    try {
      const checkInDate = new Date(data.checkInDate)
      const checkOutDate = new Date(data.checkOutDate)
      const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))
      const totalPrice = nights * roomPrice

      await createBooking.mutateAsync({
        roomId,
        checkInDate: data.checkInDate,
        checkOutDate: data.checkOutDate,
        numGuests: data.numGuests,
        totalPrice,
      })

      toast.success('Réservation créée avec succès!')
      form.reset()
      onOpenChange(false)
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Échec de la création de la réservation'
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Réserver {roomName}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="checkInDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date d'arrivée</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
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
              name="checkOutDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date de départ</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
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
              name="numGuests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre d'invités</FormLabel>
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

            <div className="bg-secondary/30 p-4 rounded">
              <div className="flex justify-between mb-2">
                <span className="text-foreground/70">Prix par nuit:</span>
                <span className="font-semibold">${roomPrice}</span>
              </div>
              {form.getValues('checkInDate') && form.getValues('checkOutDate') && (
                <div className="flex justify-between text-lg font-bold border-t border-border pt-2">
                  <span>Total estimé:</span>
                  <span className="text-primary">
                    ${Math.ceil((new Date(form.getValues('checkOutDate')).getTime() - new Date(form.getValues('checkInDate')).getTime()) / (1000 * 60 * 60 * 24)) * roomPrice}
                  </span>
                </div>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Réservation en cours...
                </>
              ) : (
                'Confirmer la réservation'
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
