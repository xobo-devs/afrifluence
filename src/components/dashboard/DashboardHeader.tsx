// src/components/dashboard/DashboardHeader.tsx
'use client'
import { Menu, Bell, Search, Plus, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface DashboardHeaderProps {
  user: any
  onToggleSidebar: () => void
}

export default function DashboardHeader({ user, onToggleSidebar }: DashboardHeaderProps) {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-800 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="lg:hidden text-slate-400 hover:text-white cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Bouton Home */}
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <Link href="/">
              <Home className="h-5 w-5" />
            </Link>
          </Button>

          <div className="hidden md:block">
            <h1 className="text-xl font-semibold text-white">
              Bonjour, {user?.firstName} 👋
            </h1>
            <p className="text-sm text-slate-400">
              {user?.profile?.type === 'influencer' 
                ? 'Gérez vos campagnes et collaborations'
                : 'Découvrez et collaborez avec des influenceurs'
              }
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-3">
          {/* Search */}
          <div className="hidden md:block relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            className="relative text-slate-400 hover:text-white cursor-pointer"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              3
            </span>
          </Button>

          {/* CTA Button */}
          <Button
            size="sm"
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white cursor-pointer"
          >
            <Plus className="h-4 w-4 mr-2" />
            {user?.profile?.type === 'influencer' ? 'Nouveau Post' : 'Nouvelle Campagne'}
          </Button>
        </div>
      </div>
    </header>
  )
}
