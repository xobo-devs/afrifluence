// src/app/inscription/page.tsx
'use client'

import { useState } from 'react'
import { CheckCircleIcon } from '@heroicons/react/24/outline'
import PersonalInfoStep from '@/components/signup/PersonalInfoStep'
import InfluencerInfoStep from '@/components/signup/InfluencerInfoStep'
import SocialMediaStep from '@/components/signup/SocialMediaStep'
import PricingStep from '@/components/signup/PricingStep'
import ReviewStep from '@/components/signup/ReviewStep'
import SuccessStep from '@/components/signup/SuccessStep'

export interface InfluencerFormData {
  // Données personnelles
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
  phone: string
  
  // Données influenceur
  username: string
  displayName: string
  bio: string
  country: string
  city: string
  languages: string[]
  categories: string[]
  businessPhone: string
  businessEmail: string
  contentStyle: string[]
  videoStyle: string[]
  
  // Réseaux sociaux
  instagramHandle: string
  instagramFollowers: number
  tiktokHandle: string
  tiktokFollowers: number
  youtubeHandle: string
  youtubeSubscribers: number
  facebookHandle: string
  facebookFollowers: number
  twitterHandle: string
  twitterFollowers: number
  linkedinHandle: string
  linkedinFollowers: number
  
  // Tarification
  instagramPostPrice: number | null
  instagramStoryPrice: number | null
  tiktokVideoPrice: number | null
  youtubeVideoPrice: number | null
  eventPrice: number | null
}

const initialFormData: InfluencerFormData = {
  email: '',
  password: '',
  confirmPassword: '',
  firstName: '',
  lastName: '',
  phone: '',
  username: '',
  displayName: '',
  bio: '',
  country: '',
  city: '',
  languages: [],
  categories: [],
  businessPhone: '',
  businessEmail: '',
  contentStyle: [],
  videoStyle: [],
  instagramHandle: '',
  instagramFollowers: 0,
  tiktokHandle: '',
  tiktokFollowers: 0,
  youtubeHandle: '',
  youtubeSubscribers: 0,
  facebookHandle: '',
  facebookFollowers: 0,
  twitterHandle: '',
  twitterFollowers: 0,
  linkedinHandle: '',
  linkedinFollowers: 0,
  instagramPostPrice: null,
  instagramStoryPrice: null,
  tiktokVideoPrice: null,
  youtubeVideoPrice: null,
  eventPrice: null
}

const steps = [
  { id: 1, name: 'Informations personnelles', description: 'Vos données de base' },
  { id: 2, name: 'Profil influenceur', description: 'Votre identité créative' },
  { id: 3, name: 'Réseaux sociaux', description: 'Vos plateformes et métriques' },
  { id: 4, name: 'Tarification', description: 'Vos prix par service' },
  { id: 5, name: 'Révision', description: 'Vérifiez vos informations' }
]

export default function InscriptionPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<InfluencerFormData>(initialFormData)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateFormData = (data: Partial<InfluencerFormData>) => {
    setFormData(prev => ({ ...prev, ...data }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/influencers/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Erreur lors de l\'inscription')
      }

      setIsSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return <SuccessStep />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Rejoignez
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent ml-2">
              AfriFluence
            </span>
          </h1>
          <p className="text-slate-400">
            Créez votre profil d'influenceur et connectez-vous avec les meilleures marques africaines
          </p>
        </div>

        {/* Indicateur de progression */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                  currentStep > step.id 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : currentStep === step.id 
                    ? 'bg-blue-500 border-blue-500 text-white'
                    : 'border-slate-600 text-slate-400'
                }`}>
                  {currentStep > step.id ? (
                    <CheckCircleIcon className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-20 h-0.5 mx-4 transition-colors ${
                    currentStep > step.id ? 'bg-green-500' : 'bg-slate-600'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <h2 className="text-lg font-semibold text-white">
              {steps[currentStep - 1]?.name}
            </h2>
            <p className="text-sm text-slate-400">
              {steps[currentStep - 1]?.description}
            </p>
          </div>
        </div>

        {/* Contenu du formulaire */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm mb-8">
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {currentStep === 1 && (
            <PersonalInfoStep 
              formData={formData} 
              updateFormData={updateFormData}
              onNext={nextStep}
            />
          )}

          {currentStep === 2 && (
            <InfluencerInfoStep 
              formData={formData} 
              updateFormData={updateFormData}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}

          {currentStep === 3 && (
            <SocialMediaStep 
              formData={formData} 
              updateFormData={updateFormData}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}

          {currentStep === 4 && (
            <PricingStep 
              formData={formData} 
              updateFormData={updateFormData}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}

          {currentStep === 5 && (
            <ReviewStep 
              formData={formData}
              onPrev={prevStep}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          )}
        </div>
      </div>
    </div>
  )
}
