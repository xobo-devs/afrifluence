// src/components/signup/InfluencerInfoStep.tsx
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

const COUNTRIES = [
  'Algérie', 'Angola', 'Bénin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cameroun', 
  'Cap-Vert', 'République centrafricaine', 'Tchad', 'Comores', 'Congo', 
  'République démocratique du Congo', "Côte d'Ivoire", 'Djibouti', 'Égypte', 
  'Guinée équatoriale', 'Érythrée', 'Éthiopie', 'Gabon', 'Gambie', 'Ghana', 
  'Guinée', 'Guinée-Bissau', 'Kenya', 'Lesotho', 'Liberia', 'Libye', 
  'Madagascar', 'Malawi', 'Mali', 'Mauritanie', 'Maurice', 'Maroc', 
  'Mozambique', 'Namibie', 'Niger', 'Nigeria', 'Rwanda', 'Sao Tomé-et-Principe', 
  'Sénégal', 'Seychelles', 'Sierra Leone', 'Somalie', 'Afrique du Sud', 
  'Soudan du Sud', 'Soudan', 'Eswatini', 'Tanzanie', 'Togo', 'Tunisie', 
  'Ouganda', 'Zambie', 'Zimbabwe'
]

const LANGUAGES = [
  'Français', 'Anglais', 'Arabe', 'Portugais', 'Swahili', 'Hausa', 'Yoruba', 
  'Igbo', 'Amharique', 'Lingala', 'Wolof', 'Berbère', 'Afrikaans', 'Zulu'
]

const CATEGORIES = [
  'Mode', 'Beauté', 'Lifestyle', 'Tech', 'Sport', 'Musique', 'Voyage', 
  'Cuisine', 'Éducation', 'Business', 'Santé', 'Gaming', 'Art', 'Photography'
]

const CONTENT_STYLES = [
  'Comedy', 'Educational', 'Lifestyle', 'Fitness', 'Beauty', 'Tech', 
  'Food', 'Travel', 'Music', 'Fashion', 'Gaming', 'News', 'Business'
]

const VIDEO_STYLES = [
  'Short Form', 'Long Form', 'Live Stream', 'Story Format', 'Tutorial', 
  'Review', 'Vlog'
]

export default function InfluencerInfoStep({ formData, updateFormData, onNext, onPrev }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateStep = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.username.trim()) newErrors.username = 'Le nom d\'utilisateur est requis'
    if (!formData.displayName.trim()) newErrors.displayName = 'Le nom d\'affichage est requis'
    if (!formData.country) newErrors.country = 'Le pays est requis'
    if (formData.languages.length === 0) newErrors.languages = 'Au moins une langue est requise'
    if (formData.categories.length === 0) newErrors.categories = 'Au moins une catégorie est requise'
    if (!formData.businessPhone.trim()) newErrors.businessPhone = 'Le numéro professionnel est requis'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      onNext()
    }
  }

  const handleInputChange = (field: keyof InfluencerFormData, value: string) => {
    updateFormData({ [field]: value })
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleMultiSelectChange = (field: keyof InfluencerFormData, value: string) => {
    const currentArray = formData[field] as string[]
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value]
    
    updateFormData({ [field]: newArray })
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Username */}
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-2">
            Nom d'utilisateur *
          </label>
          <input
            type="text"
            id="username"
            value={formData.username}
            onChange={(e) => handleInputChange('username', e.target.value)}
            className={`w-full bg-slate-800/50 border rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.username ? 'border-red-500' : 'border-slate-600'
            }`}
            placeholder="@votre_username"
          />
          {errors.username && <p className="text-red-400 text-sm mt-1">{errors.username}</p>}
        </div>

        {/* Display Name */}
        <div>
          <label htmlFor="displayName" className="block text-sm font-medium text-slate-300 mb-2">
            Nom d'affichage *
          </label>
          <input
            type="text"
            id="displayName"
            value={formData.displayName}
            onChange={(e) => handleInputChange('displayName', e.target.value)}
            className={`w-full bg-slate-800/50 border rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.displayName ? 'border-red-500' : 'border-slate-600'
            }`}
            placeholder="Nom visible par le public"
          />
          {errors.displayName && <p className="text-red-400 text-sm mt-1">{errors.displayName}</p>}
        </div>
      </div>

      {/* Bio */}
      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-slate-300 mb-2">
          Biographie
        </label>
        <textarea
          id="bio"
          value={formData.bio}
          onChange={(e) => handleInputChange('bio', e.target.value)}
          rows={4}
          className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none"
          placeholder="Décrivez-vous en quelques mots..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pays */}
        <div>
          <label htmlFor="country" className="block text-sm font-medium text-slate-300 mb-2">
            Pays *
          </label>
          <select
            id="country"
            value={formData.country}
            onChange={(e) => handleInputChange('country', e.target.value)}
            className={`w-full bg-slate-800/50 border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.country ? 'border-red-500' : 'border-slate-600'
            }`}
          >
            <option value="">Sélectionnez votre pays</option>
            {COUNTRIES.map(country => (
              <option key={country} value={country} className="bg-slate-800">
                {country}
              </option>
            ))}
          </select>
          {errors.country && <p className="text-red-400 text-sm mt-1">{errors.country}</p>}
        </div>

        {/* Ville */}
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-slate-300 mb-2">
            Ville
          </label>
          <input
            type="text"
            id="city"
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            placeholder="Votre ville"
          />
        </div>
      </div>

      {/* Langues */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Langues parlées *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {LANGUAGES.map(language => (
            <button
              key={language}
              type="button"
              onClick={() => handleMultiSelectChange('languages', language)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                formData.languages.includes(language)
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-800/50 border border-slate-600 text-slate-300 hover:border-blue-500/50'
              }`}
            >
              {language}
            </button>
          ))}
        </div>
        {errors.languages && <p className="text-red-400 text-sm mt-1">{errors.languages}</p>}
      </div>

      {/* Catégories */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Catégories de contenu *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              onClick={() => handleMultiSelectChange('categories', category)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                formData.categories.includes(category)
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-800/50 border border-slate-600 text-slate-300 hover:border-green-500/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {errors.categories && <p className="text-red-400 text-sm mt-1">{errors.categories}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Téléphone professionnel */}
        <div>
          <label htmlFor="businessPhone" className="block text-sm font-medium text-slate-300 mb-2">
            Téléphone professionnel *
          </label>
          <input
            type="tel"
            id="businessPhone"
            value={formData.businessPhone}
            onChange={(e) => handleInputChange('businessPhone', e.target.value)}
            className={`w-full bg-slate-800/50 border rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.businessPhone ? 'border-red-500' : 'border-slate-600'
            }`}
            placeholder="Numéro pour les collaborations"
          />
          {errors.businessPhone && <p className="text-red-400 text-sm mt-1">{errors.businessPhone}</p>}
        </div>

        {/* Email professionnel */}
        <div>
          <label htmlFor="businessEmail" className="block text-sm font-medium text-slate-300 mb-2">
            Email professionnel
          </label>
          <input
            type="email"
            id="businessEmail"
            value={formData.businessEmail}
            onChange={(e) => handleInputChange('businessEmail', e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            placeholder="Email pour les partenariats"
          />
        </div>
      </div>

      {/* Style de contenu */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Style de contenu
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {CONTENT_STYLES.map(style => (
            <button
              key={style}
              type="button"
              onClick={() => handleMultiSelectChange('contentStyle', style)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                formData.contentStyle.includes(style)
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-800/50 border border-slate-600 text-slate-300 hover:border-purple-500/50'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Style de vidéo */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Style de vidéo
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {VIDEO_STYLES.map(style => (
            <button
              key={style}
              type="button"
              onClick={() => handleMultiSelectChange('videoStyle', style)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                formData.videoStyle.includes(style)
                  ? 'bg-orange-500 text-white'
                  : 'bg-slate-800/50 border border-slate-600 text-slate-300 hover:border-orange-500/50'
              }`}
            >
              {style}
            </button>
          ))}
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
