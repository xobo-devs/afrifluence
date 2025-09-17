// src/components/signup/ReviewStep.tsx
'use client'

import { InfluencerFormData } from '@/app/(auth)/inscription/page'
import { ChevronLeftIcon, SparklesIcon } from '@heroicons/react/24/outline'

interface Props {
  formData: InfluencerFormData
  onPrev: () => void
  onSubmit: () => void
  isLoading: boolean
}

export default function ReviewStep({ formData, onPrev, onSubmit, isLoading }: Props) {
  const totalFollowers = (formData.instagramFollowers || 0) + 
                        (formData.tiktokFollowers || 0) + 
                        (formData.youtubeSubscribers || 0) + 
                        (formData.facebookFollowers || 0) + 
                        (formData.twitterFollowers || 0) + 
                        (formData.linkedinFollowers || 0)

  const socialPlatforms = [
    { name: 'Instagram', handle: formData.instagramHandle, followers: formData.instagramFollowers },
    { name: 'TikTok', handle: formData.tiktokHandle, followers: formData.tiktokFollowers },
    { name: 'YouTube', handle: formData.youtubeHandle, followers: formData.youtubeSubscribers },
    { name: 'Facebook', handle: formData.facebookHandle, followers: formData.facebookFollowers },
    { name: 'Twitter', handle: formData.twitterHandle, followers: formData.twitterFollowers },
    { name: 'LinkedIn', handle: formData.linkedinHandle, followers: formData.linkedinFollowers },
  ].filter(platform => platform.handle && platform.handle.trim() !== '')

  const pricingServices = [
    { name: 'Post Instagram', price: formData.instagramPostPrice },
    { name: 'Story Instagram', price: formData.instagramStoryPrice },
    { name: 'Vidéo TikTok', price: formData.tiktokVideoPrice },
    { name: 'Vidéo YouTube', price: formData.youtubeVideoPrice },
    { name: 'Événement', price: formData.eventPrice },
  ].filter(service => service.price && service.price > 0)

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Vérifiez votre profil</h2>
        <p className="text-slate-400">
          Relisez vos informations avant de créer votre compte influenceur
        </p>
      </div>

      {/* Informations personnelles */}
      <div className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          👤 Informations personnelles
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-400">Nom complet:</span>
            <span className="text-white ml-2">{formData.firstName} {formData.lastName}</span>
          </div>
          <div>
            <span className="text-slate-400">Email:</span>
            <span className="text-white ml-2">{formData.email}</span>
          </div>
          <div>
            <span className="text-slate-400">Téléphone:</span>
            <span className="text-white ml-2">{formData.phone}</span>
          </div>
          <div>
            <span className="text-slate-400">Téléphone pro:</span>
            <span className="text-white ml-2">{formData.businessPhone}</span>
          </div>
        </div>
      </div>

      {/* Profil influenceur */}
      <div className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          ⭐ Profil influenceur
        </h3>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-400">Username:</span>
              <span className="text-white ml-2">@{formData.username}</span>
            </div>
            <div>
              <span className="text-slate-400">Nom d'affichage:</span>
              <span className="text-white ml-2">{formData.displayName}</span>
            </div>
            <div>
              <span className="text-slate-400">Pays:</span>
              <span className="text-white ml-2">{formData.country}</span>
            </div>
            {formData.city && (
              <div>
                <span className="text-slate-400">Ville:</span>
                <span className="text-white ml-2">{formData.city}</span>
              </div>
            )}
          </div>
          
          {formData.bio && (
            <div>
              <span className="text-slate-400">Bio:</span>
              <p className="text-white mt-1">{formData.bio}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="text-slate-400">Langues:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {formData.languages.map(lang => (
                  <span key={lang} className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-slate-400">Catégories:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {formData.categories.map(cat => (
                  <span key={cat} className="bg-green-500/20 text-green-300 px-2 py-1 rounded text-xs">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Réseaux sociaux */}
      <div className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          📱 Réseaux sociaux
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socialPlatforms.map(platform => (
            <div key={platform.name} className="bg-slate-800/30 rounded-lg p-3">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-white font-medium">{platform.name}</span>
                  <p className="text-slate-400 text-sm">@{platform.handle}</p>
                </div>
                <div className="text-right">
                  <div className="text-blue-400 font-semibold">
                    {(platform.followers || 0).toLocaleString()}
                  </div>
                  <div className="text-slate-400 text-xs">followers</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{totalFollowers.toLocaleString()}</div>
            <div className="text-blue-300 text-sm">Total Followers</div>
          </div>
        </div>
      </div>

      {/* Tarification */}
      {pricingServices.length > 0 && (
        <div className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            💰 Tarification
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pricingServices.map(service => (
              <div key={service.name} className="flex justify-between items-center bg-slate-800/30 rounded-lg px-4 py-3">
                <span className="text-slate-300">{service.name}</span>
                <span className="text-white font-semibold">
                  {(service.price || 0).toLocaleString('fr-FR')} FCFA
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Conditions et soumission */}
      <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
        <div className="flex items-start space-x-3 mb-4">
          <input 
            type="checkbox" 
            id="terms" 
            className="mt-1 w-4 h-4 text-blue-600 bg-slate-800 border-slate-600 rounded focus:ring-blue-500 focus:ring-2"
            required
          />
          <label htmlFor="terms" className="text-sm text-slate-300">
            J'accepte les{' '}
            <a href="/conditions" className="text-blue-400 hover:text-blue-300 underline cursor-pointer">
              conditions d'utilisation
            </a>{' '}
            et la{' '}
            <a href="/confidentialite" className="text-blue-400 hover:text-blue-300 underline cursor-pointer">
              politique de confidentialité
            </a>
          </label>
        </div>

        <div className="flex items-start space-x-3">
          <input 
            type="checkbox" 
            id="marketing" 
            className="mt-1 w-4 h-4 text-blue-600 bg-slate-800 border-slate-600 rounded focus:ring-blue-500 focus:ring-2"
          />
          <label htmlFor="marketing" className="text-sm text-slate-300">
            Je souhaite recevoir des newsletters et des offres de collaboration par email
          </label>
        </div>
      </div>

      {/* Boutons de navigation */}
      <div className="flex justify-between pt-6">
        <button
          onClick={onPrev}
          disabled={isLoading}
          className="bg-slate-700/50 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeftIcon className="mr-2 h-5 w-5" />
          Précédent
        </button>
        
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 flex items-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Création en cours...
            </>
          ) : (
            <>
              <SparklesIcon className="mr-2 h-5 w-5" />
              Créer mon compte
            </>
          )}
        </button>
      </div>
    </div>
  )
}
