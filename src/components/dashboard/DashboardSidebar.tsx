// src/components/dashboard/DashboardSidebar.tsx (mise à jour)
'use client'

import { useState } from 'react'
import { 
  LayoutDashboard, 
  User, 
  Megaphone, 
  BarChart3, 
  MessageSquare, 
  Wallet, 
  Settings, 
  HelpCircle,
  Crown,
  Building2,
  Users,
  Shield,
  FileText,
  Database,
  Activity,
  Sparkles
} from 'lucide-react'
import { DashboardView } from './DashboardLayout'

interface MenuItem {
  id: DashboardView | string
  label: string
  icon: React.ComponentType<any>
  badge?: string
  adminOnly?: boolean
  influencerOnly?: boolean
  brandOnly?: boolean
}

interface DashboardSidebarProps {
  activeView: DashboardView
  setActiveView: (view: DashboardView) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  user: any
}

export default function DashboardSidebar({ 
  activeView, 
  setActiveView, 
  isOpen, 
  setIsOpen, 
  user 
}: DashboardSidebarProps) {
  const isInfluencer = user?.profile?.type === 'influencer'
  const isBrand = user?.profile?.type === 'brand' 
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN'

  // Menu items adaptatifs
  const getMenuItems = (): MenuItem[] => {
    const allItems: MenuItem[] = [
      // Items communs
      {
        id: 'overview',
        label: 'Vue d\'ensemble',
        icon: LayoutDashboard
      },
      {
        id: 'profile',
        label: 'Mon Profil',
        icon: User
      },

      // Items pour influenceurs
      {
        id: 'campaigns',
        label: 'Mes Candidatures',
        icon: Megaphone,
        badge: '3',
        influencerOnly: true
      },
      {
        id: 'analytics',
        label: 'Analytics',
        icon: BarChart3,
        influencerOnly: true
      },
      {
        id: 'messages',
        label: 'Messages',
        icon: MessageSquare,
        badge: '12',
        influencerOnly: true
      },
      {
        id: 'earnings',
        label: 'Revenus',
        icon: Wallet,
        influencerOnly: true
      },

      // Items pour marques
      {
        id: 'campaigns',
        label: 'Mes Campagnes',
        icon: Megaphone,
        brandOnly: true
      },
      {
        id: 'analytics',
        label: 'Statistiques',
        icon: BarChart3,
        brandOnly: true
      },
      {
        id: 'messages',
        label: 'Messages',
        icon: MessageSquare,
        badge: '5',
        brandOnly: true
      },
      {
        id: 'influencers',
        label: 'Découvrir',
        icon: Users,
        brandOnly: true
      },

      // Items pour admins
      {
        id: 'admin-users',
        label: 'Utilisateurs',
        icon: Users,
        badge: '245',
        adminOnly: true
      },
      {
        id: 'admin-influencer-list',
        label: 'Influencer',
        icon: Users,
        badge: '245',
        adminOnly: true
      },
      {
        id: 'admin-campaigns',
        label: 'Toutes Campagnes',
        icon: Megaphone,
        adminOnly: true
      },
      {
        id: 'admin-analytics',
        label: 'Analytics Global',
        icon: Activity,
        adminOnly: true
      },
      {
        id: 'admin-reports',
        label: 'Rapports',
        icon: FileText,
        adminOnly: true
      },
      {
        id: 'admin-database',
        label: 'Base de données',
        icon: Database,
        adminOnly: true
      }
    ]

    // Filtrer selon le type d'utilisateur
    return allItems.filter(item => {
      if (isAdmin && item.adminOnly) return true
      if (isInfluencer && item.influencerOnly) return true
      if (isBrand && item.brandOnly) return true
      if (!item.adminOnly && !item.influencerOnly && !item.brandOnly) return true
      return false
    })
  }

  const menuItems = getMenuItems()
  
  const supportItems: MenuItem[] = [
    {
      id: 'settings',
      label: 'Paramètres',
      icon: Settings
    },
    {
      id: 'support',
      label: 'Support',
      icon: HelpCircle
    }
  ]

  const handleItemClick = (viewId: string) => {
    setActiveView(viewId as DashboardView)
    setIsOpen(false) // Fermer sur mobile
  }

  const getUserIcon = () => {
    if (isAdmin) return <Shield className="h-4 w-4 text-red-400" />
    if (isInfluencer) return <Crown className="h-4 w-4 text-yellow-400" />
    if (isBrand) return <Building2 className="h-4 w-4 text-blue-400" />
    return <User className="h-4 w-4 text-slate-400" />
  }

  const getUserLabel = () => {
    if (isAdmin) return user?.role
    if (isInfluencer) return `@${user?.profile?.username}`
    if (isBrand) return user?.profile?.companyName
    return 'Utilisateur'
  }

  return (
    <aside className={`
      fixed lg:static inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <div className="flex flex-col h-full">
        {/* Logo & User Info */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 text-white px-2 py-1 rounded-lg font-bold text-sm flex items-center space-x-1">
              <Sparkles className="h-4 w-4" />
              <span>AfriFluence</span>
            </div>
            {isAdmin && (
              <span className="bg-red-500/20 text-red-300 px-2 py-0.5 rounded text-xs font-medium">
                ADMIN
              </span>
            )}
          </div>

          {/* User Card */}
          <div className="bg-slate-800/50 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <div className="flex items-center space-x-1">
                  {getUserIcon()}
                  <p className="text-slate-400 text-xs truncate">
                    {getUserLabel()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {/* Menu Principal */}
          <div className="space-y-1">
            <h3 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {isAdmin ? 'Administration' : 'Menu Principal'}
            </h3>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`
                  w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer
                  ${activeView === item.id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }
                `}
              >
                <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Séparateur */}
          <div className="border-t border-slate-800 my-6"></div>

          {/* Support & Settings */}
          <div className="space-y-1">
            <h3 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Support
            </h3>
            {supportItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`
                  w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer
                  ${activeView === item.id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }
                `}
              >
                <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Stats Footer */}
        {isInfluencer && user?.profile?.totalFollowers && (
          <div className="p-4 border-t border-slate-800">
            <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-lg p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">Total Followers</span>
                <span className="text-green-400 font-semibold">
                  {(user?.profile?.totalFollowers || 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {isBrand && (
          <div className="p-4 border-t border-slate-800">
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-lg p-3">
              <div className="space-y-1 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Campagnes actives</span>
                  <span className="text-blue-400 font-semibold">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Budget utilisé</span>
                  <span className="text-purple-400 font-semibold">₦180K</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {isAdmin && (
          <div className="p-4 border-t border-slate-800">
            <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-lg p-3">
              <div className="space-y-1 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Utilisateurs actifs</span>
                  <span className="text-red-400 font-semibold">245</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Campagnes totales</span>
                  <span className="text-orange-400 font-semibold">89</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
