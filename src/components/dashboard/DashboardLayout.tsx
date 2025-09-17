// src/components/dashboard/DashboardLayout.tsx
'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import DashboardSidebar from './DashboardSidebar'
import DashboardHeader from './DashboardHeader'
import DashboardContent from './DashboardContent'

export type DashboardView = 
  | 'overview' 
  | 'profile' 
  | 'campaigns' 
  | 'analytics' 
  | 'messages' 
  | 'earnings' 
  | 'settings'
  | 'support'
  | 'admin-influencer-list'

export default function DashboardLayout() {
  const { user } = useAuth()
  const [activeView, setActiveView] = useState<DashboardView>('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen h-screen bg-slate-950 flex overflow-hidden">
      {/* Sidebar (scroll rester ici pour le contenu interne long) */}
      <DashboardSidebar
        activeView={activeView}
        setActiveView={setActiveView}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        user={user}
      />

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content: header sticky, contenu scrollable */}
      <div className="flex-1 flex flex-col min-w-0 h-screen">
        {/* Header fixé en haut du dashboard */}
        <div className="sticky top-0 z-30">
          <DashboardHeader
            user={user}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          />
        </div>

        {/* Scroll principal ici */}
        <main className="flex-1 overflow-y-auto p-6">
          <DashboardContent activeView={activeView} user={user} />
        </main>
      </div>
    </div>
  )
}
