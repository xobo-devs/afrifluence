// src/components/dashboard/views/CampaignsView.tsx
'use client'

import { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Eye,
  MessageSquare,
  Calendar,
  DollarSign,
  Users,
  Megaphone,
  CheckCircle} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CampaignsViewProps {
  user: any
}

const campaignStatuses = {
  active: { label: 'Actif', color: 'text-green-400 bg-green-400/10 border-green-400/20' },
  pending: { label: 'En attente', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
  completed: { label: 'Terminé', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
  cancelled: { label: 'Annulé', color: 'text-red-400 bg-red-400/10 border-red-400/20' }
}

export default function CampaignsView({ user }: CampaignsViewProps) {
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  
  const isInfluencer = user?.profile?.type === 'influencer'

  // Données simulées
  const campaigns = [
    {
      id: 1,
      title: 'Campagne Nike Air Max',
      brand: 'Nike',
      status: 'active',
      budget: 15000,
      deadline: '2025-10-15',
      description: 'Promotion de la nouvelle collection Air Max',
      deliverables: ['2 posts Instagram', '3 stories'],
      applications: 28,
      reach: 450000
    },
    {
      id: 2,
      title: 'Lancement Samsung Galaxy',
      brand: 'Samsung',
      status: 'pending',
      budget: 25000,
      deadline: '2025-11-01',
      description: 'Présentation du nouveau Samsung Galaxy S25',
      deliverables: ['1 vidéo YouTube', '1 post Instagram'],
      applications: 45,
      reach: 680000
    },
    {
      id: 3,
      title: 'Collection Printemps Zara',
      brand: 'Zara',
      status: 'completed',
      budget: 8000,
      deadline: '2025-09-30',
      description: 'Mise en avant de la nouvelle collection printemps',
      deliverables: ['4 posts Instagram', '6 stories'],
      applications: 15,
      reach: 320000
    }
  ]

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTab = activeTab === 'all' || campaign.status === activeTab
    return matchesSearch && matchesTab
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {isInfluencer ? 'Mes Candidatures' : 'Mes Campagnes'}
          </h1>
          <p className="text-slate-400 mt-1">
            {isInfluencer ? 'Gérez vos candidatures et collaborations' : 'Créez et gérez vos campagnes d\'influence'}
          </p>
        </div>

        {!isInfluencer && (
          <Button className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer">
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle campagne
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">
                {isInfluencer ? 'Candidatures' : 'Campagnes'} actives
              </p>
              <p className="text-2xl font-bold text-white">3</p>
            </div>
            <Megaphone className="h-8 w-8 text-blue-400" />
          </div>
        </div>

        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">
                {isInfluencer ? 'Revenus ce mois' : 'Budget dépensé'}
              </p>
              <p className="text-2xl font-bold text-white">₦48K</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-400" />
          </div>
        </div>

        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Portée totale</p>
              <p className="text-2xl font-bold text-white">1.2M</p>
            </div>
            <Users className="h-8 w-8 text-purple-400" />
          </div>
        </div>

        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Taux de succès</p>
              <p className="text-2xl font-bold text-white">85%</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-400" />
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-1">
            {['all', 'active', 'pending', 'completed'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700'
                }`}
              >
                {tab === 'all' ? 'Toutes' : campaignStatuses[tab as keyof typeof campaignStatuses]?.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-800/50 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white cursor-pointer">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Liste des campagnes */}
      <div className="space-y-4">
        {filteredCampaigns.map((campaign) => (
          <div key={campaign.id} className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-slate-600 transition-colors">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex-1 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-semibold text-white">{campaign.title}</h3>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${campaignStatuses[campaign.status as keyof typeof campaignStatuses].color}`}>
                      {campaignStatuses[campaign.status as keyof typeof campaignStatuses].label}
                    </span>
                  </div>
                </div>

                <p className="text-slate-300 text-sm">{campaign.description}</p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Échéance: {new Date(campaign.deadline).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-1" />
                    Budget: ₦{campaign.budget.toLocaleString()}
                  </div>
                  {!isInfluencer && (
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {campaign.applications} candidatures
                    </div>
                  )}
                  <div className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    Portée: {(campaign.reach / 1000).toFixed(0)}K
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {campaign.deliverables.map((deliverable, index) => (
                    <span key={index} className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs">
                      {deliverable}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white cursor-pointer">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white cursor-pointer">
                  <MessageSquare className="h-4 w-4" />
                </Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer">
                  {isInfluencer ? 'Voir détails' : 'Gérer'}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="text-center py-12">
          <Megaphone className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Aucune campagne trouvée</h3>
          <p className="text-slate-400">
            {isInfluencer 
              ? 'Vous n\'avez pas encore de candidatures actives'
              : 'Créez votre première campagne pour commencer'
            }
          </p>
        </div>
      )}
    </div>
  )
}
