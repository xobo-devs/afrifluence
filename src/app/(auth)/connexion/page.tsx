'use client'
import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { EyeIcon, EyeSlashIcon, SparklesIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { useAuth } from '@/hooks/useAuth'

interface LoginFormData {
  email: string
  password: string
}

function LoadingSpinner({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      role="status"
      aria-label="Chargement en cours"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
    </svg>
  )
}

// Composant de fallback pour Suspense
function ConnexionFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
          </div>
        </div>
        <div className="bg-white border border-red-100 rounded-2xl shadow-xl p-8">
          <div className="animate-pulse space-y-6">
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Composant principal avec la logique de connexion
function ConnexionForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectUrl = searchParams.get('redirect') || '/'

  const { login, loading: authLoading } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<LoginFormData>({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (error) setError(null)
    if (fieldErrors[field]) setFieldErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}
    if (!formData.email.trim()) errors.email = "L'email est requis"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = "Format d'email invalide"
    if (!formData.password) errors.password = "Le mot de passe est requis"
    else if (formData.password.length < 6) errors.password = "Le mot de passe doit contenir au moins 6 caractères"
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsLoading(true)
    setError(null)
    try {
      const user = await login(formData.email, formData.password)
      await new Promise(resolve => setTimeout(resolve, 100))
      if (redirectUrl && redirectUrl !== '/') {
        router.push(redirectUrl)
      } else if (user.role === 'SUPER_ADMIN' || user.role === 'ADMIN') {
        router.push('/dashboard/influenceur')
      } else if (user.profile?.type === 'influencer') {
        router.push('/dashboard/influenceur')
      } else if (user.profile?.type === 'brand') {
        router.push('/dashboard/influenceur')
      } else {
        router.push('/dashboard/influenceur')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const isSubmitting = isLoading || authLoading

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-16 left-5 w-48 h-48 bg-red-100/40 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-8 w-40 h-40 bg-pink-100/30 rounded-full blur-2xl"></div>
      </div>
      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Bon retour !</h1>
          <p className="text-neutral-500">Connectez-vous à votre compte pour accéder à votre dashboard et découvrir de nouvelles opportunités.</p>
        </div>
        {/* Formulaire */}
        <div className="bg-white border border-red-100 rounded-2xl shadow-xl p-8">
          {/* Message d'erreur global */}
          {error && (
            <div className="mb-6 bg-red-100 border border-red-300 rounded-lg p-4 flex items-start space-x-3">
              <ExclamationTriangleIcon className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-600 text-sm font-medium">Erreur de connexion</p>
                <p className="text-red-500 text-sm mt-1">{error}</p>
              </div>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                Adresse email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full bg-red-50 border rounded-lg px-4 py-3 text-neutral-900 placeholder-red-300 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors ${fieldErrors.email ? 'border-red-500' : 'border-red-200'}`}
                placeholder="votre.email@exemple.com"
                disabled={isSubmitting}
                autoComplete="username"
              />
              {fieldErrors.email && (
                <p className="text-red-500 text-sm mt-1">{fieldErrors.email}</p>
              )}
            </div>
            {/* Mot de passe */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`w-full bg-red-50 border rounded-lg px-4 py-3 pr-12 text-neutral-900 placeholder-red-300 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors ${fieldErrors.password ? 'border-red-500' : 'border-red-200'}`}
                  placeholder="Votre mot de passe"
                  disabled={isSubmitting}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-400 hover:text-red-600 transition-colors"
                  disabled={isSubmitting}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-red-500 text-sm mt-1">{fieldErrors.password}</p>
              )}
            </div>
            {/* Options supplémentaires */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input 
                  id="remember-me" 
                  name="remember-me" 
                  type="checkbox" 
                  className="h-4 w-4 text-red-600 border-red-300 focus:ring-red-500 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 text-sm text-neutral-700">
                  Se souvenir de moi
                </label>
              </div>
              <Link 
                href="/mot-de-passe-oublie" 
                className="text-sm text-red-600 hover:text-red-400 transition-colors cursor-pointer"
              >
                Mot de passe oublié ?
              </Link>
            </div>
            {/* Bouton de connexion */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-red-600 to-pink-500 hover:from-red-700 hover:to-red-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center transition-all duration-300 shadow-md active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <LoadingSpinner className="h-5 w-5 mr-2" />
                  Connexion en cours...
                </>
              ) : (
                <>
                  <SparklesIcon className="mr-2 h-5 w-5" />
                  Se connecter
                </>
              )}
            </button>
          </form>
          {/* Séparateur */}
          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-red-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-neutral-400">Nouveau sur AfriFluence ?</span>
            </div>
          </div>
          {/* Liens d'inscription */}
          <div className="mt-8 space-y-3">
            <Link 
              href="/inscription" 
              className="w-full inline-block text-center text-red-700 font-semibold bg-white border border-red-200 hover:border-red-400 hover:bg-red-50 rounded-xl py-3 transition-all duration-200"
            >
              Créer un compte influenceur
            </Link>
            <div className="text-center">
              <p className="text-neutral-600 text-sm">
                Vous êtes une marque ?{' '}
                <Link 
                  href="/inscription-marque" 
                  className="text-red-600 hover:text-red-400 font-medium transition-colors cursor-pointer"
                >
                  Créer un compte entreprise
                </Link>
              </p>
            </div>
          </div>
        </div>
        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-neutral-500 text-xs">
            En vous connectant, vous acceptez nos{' '}
            <Link href="/conditions" className="text-red-600 hover:text-red-400">
              conditions d'utilisation
            </Link>
            {' '}et notre{' '}
            <Link href="/confidentialite" className="text-red-600 hover:text-red-400">
              politique de confidentialité
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

// Composant principal qui exporte - avec Suspense
export default function ConnexionPage() {
  return (
    <Suspense fallback={<ConnexionFallback />}>
      <ConnexionForm />
    </Suspense>
  )
}
