// src/hooks/useAuth.ts
'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

// Types pour l'utilisateur
interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  avatar?: string
  role: 'USER' | 'ADMIN' | 'SUPER_ADMIN'
  isActive: boolean
  createdAt: string
  lastLogin?: string
  profile?: {
    type: 'influencer' | 'brand'
    username?: string
    displayName?: string
    companyName?: string
    verified: boolean
    totalFollowers?: number
    [key: string]: any
  }
}

// Types pour le contexte d'authentification
interface AuthContextType {
  user: User | null
  loading: boolean
  isAuthenticated: boolean
  isInfluencer: boolean
  isBrand: boolean
  isAdmin: boolean
  isSuperAdmin: boolean
  login: (email: string, password: string) => Promise<User>
  logout: () => Promise<void>
  checkAuth: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
}

// Valeurs par défaut du contexte
const defaultContextValue: AuthContextType = {
  user: null,
  loading: true,
  isAuthenticated: false,
  isInfluencer: false,
  isBrand: false,
  isAdmin: false,
  isSuperAdmin: false,
  login: async () => { throw new Error('AuthProvider not found') },
  logout: async () => { throw new Error('AuthProvider not found') },
  checkAuth: async () => { throw new Error('AuthProvider not found') },
  updateUser: () => { throw new Error('AuthProvider not found') }
}

// Création du contexte
const AuthContext = createContext<AuthContextType>(defaultContextValue)

// Props pour le AuthProvider
interface AuthProviderProps {
  children: ReactNode
}

// Composant AuthProvider
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  // Fonction pour vérifier l'authentification
  const checkAuth = async (): Promise<void> => {
    try {
      setLoading(true)
      const response = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'include', // Important pour les cookies
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success && result.user) {
          setUser(result.user)
        } else {
          setUser(null)
        }
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Erreur vérification auth:', error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  // Fonction de connexion
  const login = async (email: string, password: string): Promise<User> => {
    try {
      setLoading(true)
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Erreur de connexion')
      }

      if (result.success && result.user) {
        setUser(result.user)
        return result.user
      } else {
        throw new Error('Données utilisateur invalides')
      }
    } catch (error) {
      setLoading(false)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // Fonction de déconnexion
  const logout = async (): Promise<void> => {
    try {
      setLoading(true)
      await fetch('/api/auth/logout', { 
        method: 'POST',
        credentials: 'include'
      })
      
      setUser(null)
      router.push('/connexion')
    } catch (error) {
      console.error('Erreur déconnexion:', error)
      // Même en cas d'erreur, on déconnecte localement
      setUser(null)
      router.push('/connexion')
    } finally {
      setLoading(false)
    }
  }

  // Fonction pour mettre à jour les données utilisateur
  const updateUser = (userData: Partial<User>): void => {
    if (user) {
      setUser({ ...user, ...userData })
    }
  }

  // Vérifier l'authentification au montage du composant
  useEffect(() => {
    checkAuth()
  }, [])

  // Valeurs calculées
  const isAuthenticated = !!user
  const isInfluencer = user?.profile?.type === 'influencer'
  const isBrand = user?.profile?.type === 'brand'
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN'
  const isSuperAdmin = user?.role === 'SUPER_ADMIN'

  // Valeur du contexte
  const contextValue: AuthContextType = {
    user,
    loading,
    isAuthenticated,
    isInfluencer,
    isBrand,
    isAdmin,
    isSuperAdmin,
    login,
    logout,
    checkAuth,
    updateUser
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook personnalisé pour utiliser le contexte
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  
  return context
}

// Hook pour les pages protégées
export function useRequireAuth() {
  const { isAuthenticated, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/connexion')
    }
  }, [isAuthenticated, loading, router])

  return { isAuthenticated, loading }
}

// Hook pour les rôles spécifiques
export function useRequireRole(requiredRole: 'USER' | 'ADMIN' | 'SUPER_ADMIN') {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && (!user || user.role !== requiredRole)) {
      router.push('/403') // Page d'accès refusé
    }
  }, [user, loading, requiredRole, router])

  return { user, loading, hasRole: user?.role === requiredRole }
}

// Hook pour les profils spécifiques
export function useRequireProfile(requiredProfile: 'influencer' | 'brand') {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && (!user || user.profile?.type !== requiredProfile)) {
      router.push('/dashboard/influenceur') // Redirection vers dashboard général
    }
  }, [user, loading, requiredProfile, router])

  return { 
    user, 
    loading, 
    hasProfile: user?.profile?.type === requiredProfile 
  }
}

// Export des types pour utilisation dans d'autres fichiers
export type { User, AuthContextType }
