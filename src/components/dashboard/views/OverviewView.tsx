// src/components/dashboard/views/OverviewView.tsx
'use client'

import { 
  TrendingUp, 
  Users, 
  Eye, 
  DollarSign, 
  Activity,
  Megaphone,
  MessageSquare,
  Calendar
} from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: React.ComponentType<any>
  color: string
}

function StatCard({ title, value, change, trend, icon: Icon, color }: StatCardProps) {
  return (
    <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
          <div className="flex items-center mt-2">
            <TrendingUp className={`h-4 w-4 mr-1 ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`} />
            <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
              {change}
            </span>
            <span className="text-slate-400 text-sm ml-1">vs dernier mois</span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  )
}

interface OverviewViewProps {
  user: any
}

export default function OverviewView({ user }: OverviewViewProps) {
  const isInfluencer = user?.profile?.type === 'influencer'

  const influencerStats = [
    {
      title: 'Total Followers',
      value: (user?.profile?.totalFollowers || 0).toLocaleString(),
      change: '+12.5%',
      trend: 'up' as const,
      icon: Users,
      color: 'bg-gradient-to-r from-blue-500 to-blue-600'
    },
    {
      title: 'Vues ce mois',
      value: '2.4M',
      change: '+8.2%',
      trend: 'up' as const,
      icon: Eye,
      color: 'bg-gradient-to-r from-purple-500 to-purple-600'
    },
    {
      title: 'Revenus ce mois',
      value: '₦45,680',
      change: '+23.1%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'bg-gradient-to-r from-green-500 to-green-600'
    },
    {
      title: 'Engagement Rate',
      value: '4.2%',
      change: '+0.8%',
      trend: 'up' as const,
      icon: Activity,
      color: 'bg-gradient-to-r from-orange-500 to-orange-600'
    }
  ]

  const brandStats = [
    {
      title: 'Campagnes Actives',
      value: '3',
      change: '+1',
      trend: 'up' as const,
      icon: Megaphone,
      color: 'bg-gradient-to-r from-blue-500 to-blue-600'
    },
    {
      title: 'Influenceurs Contactés',
      value: '28',
      change: '+12',
      trend: 'up' as const,
      icon: Users,
      color: 'bg-gradient-to-r from-purple-500 to-purple-600'
    },
    {
      title: 'Budget Utilisé',
      value: '₦180,400',
      change: '+45.2%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'bg-gradient-to-r from-green-500 to-green-600'
    },
    {
      title: 'Portée Totale',
      value: '1.2M',
      change: '+18.5%',
      trend: 'up' as const,
      icon: Eye,
      color: 'bg-gradient-to-r from-orange-500 to-orange-600'
    }
  ]

  const stats = isInfluencer ? influencerStats : brandStats

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 border border-blue-500/20 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Bienvenue, {user?.firstName} ! 🎉
            </h2>
            <p className="text-slate-300">
              {isInfluencer 
                ? 'Voici un aperçu de vos performances et opportunités'
                : 'Gérez vos campagnes et découvrez de nouveaux talents'
              }
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
              <Activity className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Actions Rapides</h3>
            <div className="space-y-3">
              {isInfluencer ? (
                <>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer">
                    <MessageSquare className="h-4 w-4 mr-2 inline" />
                    Répondre aux messages
                  </button>
                  <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer">
                    <Calendar className="h-4 w-4 mr-2 inline" />
                    Programmer un post
                  </button>
                </>
              ) : (
                <>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer">
                    <Megaphone className="h-4 w-4 mr-2 inline" />
                    Créer une campagne
                  </button>
                  <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer">
                    <Users className="h-4 w-4 mr-2 inline" />
                    Chercher des influenceurs
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Activité Récente</h3>
            <div className="space-y-4">
              {isInfluencer ? (
                <>
                  <div className="flex items-center space-x-3 p-3 bg-slate-800/50 rounded-lg">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-white text-sm">Nouvelle proposition de Nike</p>
                      <p className="text-slate-400 text-xs">Il y a 2 heures</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-slate-800/50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-white text-sm">Post Instagram publié</p>
                      <p className="text-slate-400 text-xs">Il y a 5 heures</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center space-x-3 p-3 bg-slate-800/50 rounded-lg">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-white text-sm">@username a accepté votre proposition</p>
                      <p className="text-slate-400 text-xs">Il y a 1 heure</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-slate-800/50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-white text-sm">Campagne "Été 2025" lancée</p>
                      <p className="text-slate-400 text-xs">Il y a 3 heures</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
