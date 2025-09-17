// src/components/signup/SocialMediaStep.tsx
'use client'

import { useState } from 'react'
import { InfluencerFormData } from '@/app/(auth)/inscription/page'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

interface Props {
  formData: InfluencerFormData
  updateFormData: (data: Partial<InfluencerFormData>) => void
  onNext: () => void
  onPrev: () => void
}

const socialPlatforms = [
  {
    name: 'Instagram',
    handleField: 'instagramHandle' as keyof InfluencerFormData,
    followersField: 'instagramFollowers' as keyof InfluencerFormData,
    placeholder: '@votre_username',
    color: 'from-pink-500 to-purple-500',
    icon: '📸'
  },
  {
    name: 'TikTok',
    handleField: 'tiktokHandle' as keyof InfluencerFormData,
    followersField: 'tiktokFollowers' as keyof InfluencerFormData,
    placeholder: '@votre_username',
    color: 'from-slate-800 to-slate-900',
    icon: '🎵'
  },
  {
    name: 'YouTube',
    handleField: 'youtubeHandle' as keyof InfluencerFormData,
    followersField: 'youtubeSubscribers' as keyof InfluencerFormData,
    placeholder: '@votre_channel',
    color: 'from-red-500 to-red-600',
    icon: '📹'
  },
  {
    name: 'Facebook',
    handleField: 'facebookHandle' as keyof InfluencerFormData,
    followersField: 'facebookFollowers' as keyof InfluencerFormData,
    placeholder: 'votre.page',
    color: 'from-blue-500 to-blue-600',
    icon: '📘'
  },
  {
    name: 'Twitter',
    handleField: 'twitterHandle' as keyof InfluencerFormData,
    followersField: 'twitterFollowers' as keyof InfluencerFormData,
    placeholder: '@votre_username',
    color: 'from-sky-400 to-sky-500',
    icon: '🐦'
  },
  {
    name: 'LinkedIn',
    handleField: 'linkedinHandle' as keyof InfluencerFormData,
    followersField: 'linkedinFollowers' as keyof InfluencerFormData,
    placeholder: 'votre-profil',
    color: 'from-blue-600 to-blue-700',
    icon: '💼'
  }
]

export default function SocialMediaStep({ formData, updateFormData, onNext, onPrev }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateStep = () => {
    const newErrors: Record<string, string> = {}

    // Vérifier qu'au moins un réseau social est renseigné
    const hasAtLeastOne = socialPlatforms.some(platform => 
       formData[platform.handleField] && formData[platform.handleField]?.toString().trim() !== ''
    )

    if (!hasAtLeastOne) {
      newErrors.general = 'Au moins un réseau social est requis'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      onNext()
    }
  }

  const handleInputChange = (field: keyof InfluencerFormData, value: string | number) => {
    updateFormData({ [field]: value })
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: '' }))
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <p className="text-slate-400">
          Ajoutez vos réseaux sociaux et leurs métriques. Au moins un réseau est requis.
        </p>
      </div>

      {errors.general && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
          <p className="text-red-400 text-sm">{errors.general}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {socialPlatforms.map((platform) => (
          <div 
            key={platform.name}
            className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 bg-gradient-to-r ${platform.color} rounded-lg flex items-center justify-center text-white font-bold`}>
                {platform.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{platform.name}</h3>
            </div>

            <div className="space-y-3">
              {/* Handle */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Nom d'utilisateur
                </label>
                <input
                  type="text"
                  value={formData[platform.handleField] as string || ''}
                  onChange={(e) => handleInputChange(platform.handleField, e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  placeholder={platform.placeholder}
                />
              </div>

              {/* Followers */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {platform.name === 'YouTube' ? 'Abonnés' : 'Followers'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData[platform.followersField] as number || ''}
                  onChange={(e) => handleInputChange(platform.followersField, parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  placeholder="0"
                />
              </div>
            </div>

            {/* Indicateur de statut */}
            {formData[platform.handleField] && (
              <div className="flex items-center justify-between bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-2">
                <span className="text-green-400 text-sm font-medium">✓ Configuré</span>
                <span className="text-green-400 text-sm">
                  {(formData[platform.followersField] as number || 0).toLocaleString()} followers
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Résumé des métriques */}
      <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Résumé de votre audience</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">
              {socialPlatforms.reduce((total, platform) => 
                total + (formData[platform.followersField] as number || 0), 0
              ).toLocaleString()}
            </div>
            <div className="text-sm text-slate-400">Total Followers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              {socialPlatforms.filter(platform => 
                formData[platform.handleField] && formData[platform.handleField]?.toString().trim() !== ''
              ).length}
            </div>
            <div className="text-sm text-slate-400">Plateformes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">
              {formData.instagramFollowers && formData.instagramFollowers > 0 ? 
                Math.round((formData.instagramFollowers || 0) * 0.035 * 100) / 100 + '%' : '0%'
              }
            </div>
            <div className="text-sm text-slate-400">Engagement Est.</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">
              {formData.categories.length > 0 ? formData.categories[0] : 'N/A'}
            </div>
            <div className="text-sm text-slate-400">Catégorie Principal</div>
          </div>
        </div>
      </div>

      {/* Boutons de navigation */}
      <div className="flex justify-between pt-6">
        <button
          onClick={onPrev}
          className="bg-slate-700/50 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center cursor-pointer"
        >
          <ChevronLeftIcon className="mr-2 h-5 w-5" />
          Précédent
        </button>
        
        <button
          onClick={handleNext}
          className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 flex items-center cursor-pointer"
        >
          Continuer
          <ChevronRightIcon className="ml-2 h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
