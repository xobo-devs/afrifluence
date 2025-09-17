// src/components/dashboard/views/AnalyticsView.tsx
'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  Heart, 
  MessageCircle, 
  Share,
  BarChart3,
  PieChart,
  Users
} from 'lucide-react'

interface AnalyticsViewProps {
  user: any
}

export default function AnalyticsView({ user }: AnalyticsViewProps) {
  const [timeRange, setTimeRange] = useState('7d')
  
  const isInfluencer = user?.profile?.type === 'influencer'

  const timeRanges = [
    { value: '7d', label: '7 jours' },
    { value: '30d', label: '30 jours' },
    { value: '90d', label: '3 mois' },
    { value: '1y', label: '1 an' }
  ]

  // Données simulées
  const stats = [
    {
      title: isInfluencer ? 'Vues totales' : 'Impressions campagnes',
      value: '2.4M',
      change: '+12.5%',
      trend: 'up',
      icon: Eye,
      color: 'text-blue-400'
    },
    {
      title: isInfluencer ? 'Engagement' : 'Taux de conversion',
      value: '4.2%',
      change: '+0.8%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-400'
    },
    {
      title: isInfluencer ? 'Nouveaux followers' : 'Reach moyen',
      value: '12.8K',
      change: '-2.1%',
      trend: 'down',
      icon: Users,
      color: 'text-purple-400'
    },
    {
      title: isInfluencer ? 'Revenue ce mois' : 'Budget utilisé',
      value: '₦45,680',
      change: '+23.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-400'
    }
  ]

  const platformData = [
    { name: 'Instagram', value: 45, color: 'bg-pink-500' },
    { name: 'TikTok', value: 30, color: 'bg-black' },
    { name: 'YouTube', value: 20, color: 'bg-red-500' },
    { name: 'Twitter', value: 5, color: 'bg-blue-400' }
  ]

  const engagementData = [
    { day: 'Lun', likes: 1200, comments: 89, shares: 45 },
    { day: 'Mar', likes: 1800, comments: 156, shares: 78 },
    { day: 'Mer', likes: 1400, comments: 134, shares: 56 },
    { day: 'Jeu', likes: 2200, comments: 198, shares: 89 },
    { day: 'Ven', likes: 2800, comments: 245, shares: 134 },
    { day: 'Sam', likes: 3200, comments: 289, shares: 156 },
    { day: 'Dim', likes: 2400, comments: 234, shares: 123 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 mt-1">
            {isInfluencer ? 'Suivez vos performances sur toutes les plateformes' : 'Analysez vos campagnes et leur performance'}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {timeRanges.map((range) => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                timeRange === range.value
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
              <div className={`flex items-center ${
                stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {stat.trend === 'up' ? 
                  <TrendingUp className="h-4 w-4 mr-1" /> : 
                  <TrendingDown className="h-4 w-4 mr-1" />
                }
                <span className="text-sm font-medium">{stat.change}</span>
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-slate-400 text-sm">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graphique d'engagement */}
        <div className="lg:col-span-2 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">
              {isInfluencer ? 'Engagement cette semaine' : 'Performance des campagnes'}
            </h3>
            <BarChart3 className="h-5 w-5 text-slate-400" />
          </div>
          
          <div className="space-y-4">
            {engagementData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-8 text-sm text-slate-400">{data.day}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(data.likes / 3200) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400 w-12">{data.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-slate-700">
            <div className="flex items-center space-x-2">
              <Heart className="h-4 w-4 text-pink-400" />
              <span className="text-sm text-slate-300">Likes</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-4 w-4 text-blue-400" />
              <span className="text-sm text-slate-300">Commentaires</span>
            </div>
            <div className="flex items-center space-x-2">
              <Share className="h-4 w-4 text-green-400" />
              <span className="text-sm text-slate-300">Partages</span>
            </div>
          </div>
        </div>

        {/* Répartition par plateforme */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">
              {isInfluencer ? 'Répartition audiences' : 'Répartition budget'}
            </h3>
            <PieChart className="h-5 w-5 text-slate-400" />
          </div>

          <div className="space-y-4">
            {platformData.map((platform, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${platform.color}`} />
                  <span className="text-slate-300 text-sm">{platform.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-slate-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${platform.color}`}
                      style={{ width: `${platform.value}%` }}
                    />
                  </div>
                  <span className="text-slate-400 text-xs w-8">{platform.value}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-700">
            <div className="text-center">
              <p className="text-2xl font-bold text-white">
                {isInfluencer ? '1.2M' : '₦180K'}
              </p>
              <p className="text-slate-400 text-sm">
                {isInfluencer ? 'Audience totale' : 'Budget total'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Métriques détaillées */}
      {isInfluencer && (
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Métriques détaillées</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-400">4.2%</p>
              <p className="text-slate-400 text-sm">Taux d'engagement moyen</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-400">12.8K</p>
              <p className="text-slate-400 text-sm">Nouveaux followers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-400">89%</p>
              <p className="text-slate-400 text-sm">Taux de rétention</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
