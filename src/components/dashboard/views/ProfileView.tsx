// src/components/dashboard/views/ProfileView.tsx
'use client'

import { useState } from 'react'
import { 
  User, 
  Camera, 
  MapPin, 
  Instagram,
  Youtube,
  Save,
  Edit3
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ProfileViewProps {
  user: any
}

export default function ProfileView({ user }: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    bio: user?.profile?.bio || '',
    city: user?.profile?.city || '',
    country: user?.profile?.country || '',
    phone: user?.phone || '',
    businessEmail: user?.profile?.businessEmail || '',
  })

  const isInfluencer = user?.profile?.type === 'influencer'

  const handleSave = () => {
    // API call to update profile
    console.log('Saving profile data:', profileData)
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      {/* Header avec photo de profil */}
      <div className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
              {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
            </div>
            <button className="absolute -bottom-2 -right-2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors cursor-pointer">
              <Camera className="h-4 w-4" />
            </button>
          </div>

          {/* Infos principales */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-2xl font-bold text-white">
                {user?.firstName} {user?.lastName}
              </h1>
              <Button
                onClick={() => setIsEditing(!isEditing)}
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                {isEditing ? 'Annuler' : 'Modifier'}
              </Button>
            </div>
            
            {isInfluencer && (
              <p className="text-blue-400 text-lg">@{user?.profile?.username}</p>
            )}
            
            <div className="flex items-center space-x-4 text-slate-400 text-sm mt-2">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {user?.profile?.city}, {user?.profile?.country}
              </div>
              {isInfluencer && (
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {(user?.profile?.totalFollowers || 0).toLocaleString()} followers
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations personnelles */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 space-y-6">
            <h2 className="text-xl font-semibold text-white">Informations personnelles</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Prénom</label>
                <input
                  type="text"
                  value={profileData.firstName}
                  onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                  disabled={!isEditing}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Nom</label>
                <input
                  type="text"
                  value={profileData.lastName}
                  onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                  disabled={!isEditing}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Ville</label>
                <input
                  type="text"
                  value={profileData.city}
                  onChange={(e) => setProfileData({...profileData, city: e.target.value})}
                  disabled={!isEditing}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Pays</label>
                <input
                  type="text"
                  value={profileData.country}
                  onChange={(e) => setProfileData({...profileData, country: e.target.value})}
                  disabled={!isEditing}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Téléphone</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  disabled={!isEditing}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email professionnel</label>
                <input
                  type="email"
                  value={profileData.businessEmail}
                  onChange={(e) => setProfileData({...profileData, businessEmail: e.target.value})}
                  disabled={!isEditing}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Biographie</label>
              <textarea
                value={profileData.bio}
                onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                disabled={!isEditing}
                rows={4}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60 resize-none"
                placeholder="Parlez-nous de vous..."
              />
            </div>

            {isEditing && (
              <div className="flex space-x-3">
                <Button
                  onClick={handleSave}
                  className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </Button>
                <Button
                  onClick={() => setIsEditing(false)}
                  variant="ghost"
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  Annuler
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Réseaux sociaux pour influenceurs */}
        {isInfluencer && (
          <div className="space-y-6">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Réseaux sociaux</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Instagram className="h-5 w-5 text-pink-400" />
                    <div>
                      <p className="text-white text-sm">@{user?.profile?.instagramHandle}</p>
                      <p className="text-slate-400 text-xs">{(user?.profile?.instagramFollowers || 0).toLocaleString()} followers</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Youtube className="h-5 w-5 text-red-400" />
                    <div>
                      <p className="text-white text-sm">@{user?.profile?.youtubeHandle}</p>
                      <p className="text-slate-400 text-xs">{(user?.profile?.youtubeSubscribers || 0).toLocaleString()} abonnés</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Statistiques</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Followers</span>
                  <span className="text-white font-semibold">{(user?.profile?.totalFollowers || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Taux d'engagement</span>
                  <span className="text-green-400 font-semibold">4.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Campagnes actives</span>
                  <span className="text-blue-400 font-semibold">3</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
