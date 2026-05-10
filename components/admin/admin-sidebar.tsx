'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { LayoutDashboard, Home, UtensilsCrossed, Calendar, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'

const adminMenuItems = [
  {
    label: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    label: 'Rooms',
    href: '/admin/rooms',
    icon: Home,
  },
  {
    label: 'Room Types',
    href: '/admin/room-types',
    icon: UtensilsCrossed,
  },
  {
    label: 'Bookings',
    href: '/admin/bookings',
    icon: Calendar,
  },
]

export function AdminSidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const { logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="fixed top-4 left-4 z-40 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 border-r border-border bg-card transform transition-transform duration-300 z-30 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:relative md:translate-x-0`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 mt-8 md:mt-0">
            <div className="h-8 w-8 rounded bg-primary"></div>
            <span className="text-lg font-bold text-primary">LuxeStay</span>
          </Link>

          <div className="p-4 rounded-lg bg-secondary/30 mb-8">
            <p className="text-xs text-foreground/60">Admin Panel</p>
            <p className="font-semibold text-foreground">Management</p>
          </div>

          <Separator className="mb-8" />

          {/* Menu Items */}
          <nav className="flex-1 space-y-2">
            {adminMenuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground/70 hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <Separator className="mb-8" />

          {/* Actions */}
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full justify-start gap-3 bg-transparent"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
