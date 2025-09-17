// src/components/signup/PricingStep.tsx
'use client'

import { InfluencerFormData } from '@/app/(auth)/inscription/page'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

interface Props {
  formData: InfluencerFormData
  updateFormData: (data: Partial<InfluencerFormData>) => void
  onNext: () => void
  onPrev: () => void
}

const pricingOptions = [
  {
    platform: 'Instagram',
    services: [
      {
        name: 'Post Instagram',
        field: 'instagramPostPrice' as keyof InfluencerFormData,
        description: 'Publication permanente sur votre feed',
        icon: '📸'
      },
      {
        name: 'Story Instagram',
        field: 'instagramStoryPrice' as keyof InfluencerFormData,
        description: 'Story 24h avec possibilité de highlight',
        icon: '📱'
      }
    ]
  },
  {
    platform: 'TikTok',
    services: [
      {
        name: 'Vidéo TikTok',
        field: 'tiktokVideoPrice' as keyof InfluencerFormData,
        description: 'Vidéo courte originale sur votre profil',
        icon: '🎵'
      }
    ]
  },
  {
    platform: 'YouTube',
    services: [
      {
        name: 'Vidéo YouTube',
        field: 'youtubeVideoPrice' as keyof InfluencerFormData,
        description: 'Vidéo longue format sur votre chaîne',
        icon: '📹'
      }
    ]
  },
  {
    platform: 'Autres Services',
    services: [
      {
        name: 'Événement/Apparition',
        field: 'eventPrice' as keyof InfluencerFormData,
        description: 'Présence physique à un événement',
        icon: '🎪'
      }
    ]
  }
]

export default function PricingStep({ formData, updateFormData, onNext, onPrev }: Props) {
  const handleNext = () => {
    onNext()
  }

  const handlePriceChange = (field: keyof InfluencerFormData, value: string) => {
    const numValue = value === '' ? null : parseFloat(value)
    updateFormData({ [field]: numValue })
  }

  const formatPrice = (price: number | null) => {
    if (!price) return ''
    return price.toLocaleString('fr-FR')
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Définissez vos tarifs</h2>
        <p className="text-slate-400">
          Fixez vos prix en FCFA. Vous pourrez les modifier plus tard depuis votre profil.
        </p>
      </div>

      <div className="space-y-8">
        {pricingOptions.map((category) => (
          <div key={category.platform} className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <span className="text-2xl mr-3">
                {category.services[0].icon}
              </span>
              {category.platform}
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {category.services.map((service) => (
                <div key={service.name} className="bg-slate-800/30 border border-slate-700/30 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-white font-medium">{service.name}</h4>
                      <p className="text-sm text-slate-400">{service.description}</p>
                    </div>
                    <span className="text-xl">{service.icon}</span>
                  </div>

                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={formData[service.field] as number || ''}
                      onChange={(e) => handlePriceChange(service.field, e.target.value)}
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 pr-16 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      placeholder="0"
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 font-medium">
                      FCFA
                    </div>
                  </div>

                  {formData[service.field] && (
                    <div className="mt-2 text-sm text-green-400">
                      ≈ {formatPrice(formData[service.field] as number)} FCFA par {service.name.toLowerCase()}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions de tarifs */}
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-300 mb-3">💡 Suggestions de tarification</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-slate-300">
            <strong>Nano (1K-10K)</strong>
            <br />Post: 5K-25K FCFA
            <br />Story: 2K-10K FCFA
          </div>
          <div className="text-slate-300">
            <strong>Micro (10K-100K)</strong>
            <br />Post: 25K-100K FCFA
            <br />Story: 10K-50K FCFA
          </div>
          <div className="text-slate-300">
            <strong>Macro (100K+)</strong>
            <br />Post: 100K+ FCFA
            <br />Story: 50K+ FCFA
          </div>
        </div>
      </div>

      {/* Résumé des tarifs */}
      {Object.values(formData).some(price => price && typeof price === 'number' && price > 0) && (
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Vos tarifs configurés</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pricingOptions.flatMap(category => 
              category.services.filter(service => formData[service.field] && (formData[service.field] as number) > 0)
                .map(service => (
                  <div key={service.name} className="flex justify-between items-center bg-slate-800/50 rounded-lg px-4 py-3">
                    <span className="text-slate-300">{service.name}</span>
                    <span className="text-white font-semibold">
                      {formatPrice(formData[service.field] as number)} FCFA
                    </span>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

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
          Finaliser
          <ChevronRightIcon className="ml-2 h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
