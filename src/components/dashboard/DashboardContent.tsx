// src/components/dashboard/DashboardContent.tsx
'use client'

import { DashboardView } from './DashboardLayout'
import OverviewView from './views/OverviewView'
import ProfileView from './views/ProfileView'
import CampaignsView from './views/CampaignsView'
import AnalyticsView from './views/AnalyticsView'
import MessagesView from './views/MessagesView'
import EarningsView from './views/EarningsView'
import SettingsView from './views/SettingsView'
import SupportView from './views/SupportView'
import AdminInfluencerList from './views/AdminInfluencerList'

interface DashboardContentProps {
  activeView: DashboardView
  user: any
}

export default function DashboardContent({ activeView, user }: DashboardContentProps) {
  const renderView = () => {

    
    switch (activeView) {
      case 'overview':
        return <OverviewView user={user} />
      case 'profile':
        return <ProfileView user={user} />
        
      case 'admin-influencer-list' :
        return <AdminInfluencerList />
      case 'campaigns':
        return <CampaignsView user={user} />
      case 'analytics':
        return <AnalyticsView user={user} />
      case 'messages':
        return <MessagesView user={user} />
      case 'earnings':
        return <EarningsView user={user} />
      case 'settings':
        return <SettingsView user={user} />
      case 'support':
        return <SupportView user={user} />
      default:
        return <OverviewView user={user} />
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {renderView()}
    </div>
  )
}
