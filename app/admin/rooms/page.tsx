'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useRooms, useDeleteRoom } from '@/hooks/useRooms'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Trash2, Edit, Plus } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export default function AdminRoomsPage() {
  const router = useRouter()
  const { isAdmin, isLoading: authLoading } = useAuth()
  const { rooms, isLoading } = useRooms()
  const { mutateAsync: deleteRoom, isPending: isDeleting } = useDeleteRoom()

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      router.push('/')
    }
  }, [authLoading, isAdmin, router])

  const handleDelete = async (id: string) => {
    try {
      await deleteRoom(id)
      toast.success('Room deleted successfully')
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to delete room')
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
          className="mb-8 flex items-center justify-between"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1 className="text-4xl font-bold text-foreground">Rooms Management</h1>
            <p className="text-foreground/60 mt-2">Manage hotel rooms and inventory</p>
          </div>
          <Button asChild>
            <Link href="/admin/rooms/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Room
            </Link>
          </Button>
        </motion.div>

        {/* Rooms Table */}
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
            ) : rooms.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Room Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Capacity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rooms.map((room) => (
                      <TableRow key={room.id}>
                        <TableCell className="font-semibold">{room.name}</TableCell>
                        <TableCell>{room.roomType?.name || 'N/A'}</TableCell>
                        <TableCell className="font-bold text-primary">${room.price}</TableCell>
                        <TableCell>{room.capacity} guests</TableCell>
                        <TableCell>
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-500">
                            Active
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button size="sm" variant="outline" asChild>
                              <Link href={`/admin/rooms/${room.id}`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button size="sm" variant="outline" className="text-destructive bg-transparent">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogTitle>Delete Room</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete {room.name}? This action cannot be
                                  undone.
                                </AlertDialogDescription>
                                <div className="flex gap-3">
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDelete(room.id)}
                                    disabled={isDeleting}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </div>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <p className="text-foreground/60 mb-4">No rooms found</p>
                <Button asChild>
                  <Link href="/admin/rooms/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Create First Room
                  </Link>
                </Button>
              </div>
            )}
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
