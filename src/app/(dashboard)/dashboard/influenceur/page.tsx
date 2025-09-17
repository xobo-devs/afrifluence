// src/app/dashboard/influenceur/page.tsx
'use client'

import { useRequireProfile } from '@/hooks/useAuth'
import DashboardLayout from '@/components/dashboard/DashboardLayout'

export default function InfluenceurDashboard() {
  const {loading,  } = useRequireProfile('influencer')

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-300">Chargement de votre dashboard...</p>
        </div>
      </div>
    )
  }

  /*if (!hasProfile) {
    return null // La redirection est gérée par le hook
  }*/

  return <DashboardLayout />
}
