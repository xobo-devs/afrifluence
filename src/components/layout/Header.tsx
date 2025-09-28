'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  Menu, 
  X, 
  LogIn, 
  UserPlus, 
  ChevronDown,
  Sparkles,
  User,
  Settings,
  LayoutDashboard,
  LogOut,
  Shield
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/hooks/useAuth'

// Logo moderne avec style cohérent au Hero
function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-3 group cursor-pointer">
      <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-400 text-white px-4 py-2.5 rounded-xl font-black text-lg tracking-tight shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 group-hover:scale-105">
        <Sparkles className="h-5 w-5" />
        <span>AfriFluence</span>
      </div>
    </Link>
  )
}

function UserAvatar({ user, size = 'default' }: { user: any; size?: 'sm' | 'default' | 'lg' }) {
  const getInitials = (name: string) => {
    return name.split(' ').map(word => word.charAt(0)).join('').toUpperCase().slice(0, 2)
  }
  const getAvatarColor = (name: string) => {
    const colors = [
      'from-red-500 to-red-600',
      'from-pink-500 to-pink-600',
      'from-orange-500 to-orange-600',
      'from-yellow-500 to-yellow-600',
      'from-green-500 to-green-600'
    ]
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return colors[hash % colors.length]
  }
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    default: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  }
  const displayName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || user?.email || 'User'
  const initials = getInitials(displayName)
  const colorClass = getAvatarColor(displayName)
  
  if (user?.avatar) {
    return (
      <img
        src={user.avatar}
        alt={displayName}
        className={`${sizeClasses[size]} rounded-full object-cover border-2 border-white/20 shadow-lg`}
      />
    )
  }
  return (
    <div className={`${sizeClasses[size]} bg-gradient-to-r ${colorClass} rounded-full flex items-center justify-center text-white font-bold border-2 border-white/20 shadow-lg`}>
      {initials}
    </div>
  )
}

const navigationLinks = [
  { href: '#features', label: 'Fonctionnalités', internal: true },
  { href: '#about', label: 'À propos', internal: true },
  { href: '#contact', label: 'Contact', internal: true }
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { user, loading, logout, isAuthenticated, isInfluencer, isBrand, isAdmin } = useAuth()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getDashboardUrl = () => '/dashboard/influenceur'

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error)
    }
  }

  return (
    <header 
      className={`
        fixed top-0 z-50 w-full transition-all duration-500 backdrop-blur-lg
        ${isScrolled 
          ? 'bg-black/70 border-b border-white/10 shadow-2xl shadow-black/20' 
          : 'bg-black/40 border-b border-white/5'
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-18 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>
          
          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-white font-medium transition-all duration-300 text-sm relative group cursor-pointer"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>
          
          {/* Actions Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {!loading && (
              <>
                {!isAuthenticated ? (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                    >
                      <Link href="/connexion">
                        <LogIn className="h-4 w-4 mr-2" />
                        Connexion
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      asChild
                      className="bg-gradient-to-r from-red-600 via-red-500 to-red-400 hover:from-red-700 hover:via-red-600 hover:to-red-500 text-white font-bold shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 hover:scale-105"
                    >
                      <Link href="/inscription">
                        <UserPlus className="h-4 w-4 mr-2" />
                        S'inscrire
                      </Link>
                    </Button>
                  </>
                ) : (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="flex items-center space-x-3 hover:bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer text-white/90 px-4 py-2"
                      >
                        <UserAvatar user={user} size="sm" />
                        <div className="flex flex-col items-start">
                          <span className="text-sm font-semibold text-white">
                            {user?.firstName} {user?.lastName}
                          </span>
                          {user?.profile && (
                            <span className="text-xs text-white/60">
                              {isInfluencer && `${user.profile.username}`}
                              {isBrand && user.profile.companyName}
                              {isAdmin && user.role}
                            </span>
                          )}
                        </div>
                        <ChevronDown className="h-4 w-4 text-white/60" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-black/90 backdrop-blur-xl border border-white/10 text-white shadow-2xl">
                      <DropdownMenuLabel className="text-white/70">
                        Mon compte
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator className="bg-white/20" />
                      <DropdownMenuItem asChild className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                        <Link href={getDashboardUrl()}>
                          <LayoutDashboard className="mr-3 h-4 w-4" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                        <Link href="/profile">
                          <User className="mr-3 h-4 w-4" />
                          Mon profil
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                        <Link href="/settings">
                          <Settings className="mr-3 h-4 w-4" />
                          Paramètres
                        </Link>
                      </DropdownMenuItem>
                      {isAdmin && (
                        <DropdownMenuItem asChild className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                          <Link href="/admin">
                            <Shield className="mr-3 h-4 w-4" />
                            Administration
                          </Link>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator className="bg-white/20" />
                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="hover:bg-red-500/20 focus:bg-red-500/20 cursor-pointer text-red-300 hover:text-red-200"
                      >
                        <LogOut className="mr-3 h-4 w-4" />
                        Se déconnecter
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </>
            )}
            {loading && (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-red-500"></div>
              </div>
            )}
          </div>
          
          {/* Mobile Button */}
          <div className="flex items-center md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/10 backdrop-blur-sm border border-white/10 transition-all duration-300 cursor-pointer"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>
        
        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl">
            <div className="py-6 space-y-4">
              <div className="space-y-3">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-3 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="border-t border-white/10 my-6"></div>
              {!loading && (
                <div className="space-y-3">
                  {!isAuthenticated ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                        className="w-full justify-start text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Link href="/connexion">
                          <LogIn className="mr-3 h-4 w-4" />
                          Connexion
                        </Link>
                      </Button>
                      <Button
                        size="sm"
                        asChild
                        className="w-full justify-start bg-gradient-to-r from-red-600 via-red-500 to-red-400 text-white font-bold shadow-lg shadow-red-500/25"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Link href="/inscription">
                          <UserPlus className="mr-3 h-4 w-4" />
                          S'inscrire
                        </Link>
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center space-x-3 px-4 py-3 bg-white/5 rounded-lg">
                        <UserAvatar user={user} />
                        <div>
                          <div className="text-white font-semibold">
                            {user?.firstName} {user?.lastName}
                          </div>
                          <div className="text-white/60 text-xs">
                            {isInfluencer && `${user?.profile?.username}`}
                            {isBrand && user?.profile?.companyName}
                            {isAdmin && user?.role}
                          </div>
                        </div>
                      </div>
                      <Link
                        href={getDashboardUrl()}
                        className="flex items-center py-3 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <LayoutDashboard className="mr-3 h-4 w-4" />
                        Dashboard
                      </Link>
                      <Link
                        href="/profile"
                        className="flex items-center py-3 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <User className="mr-3 h-4 w-4" />
                        Mon profil
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center py-3 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Settings className="mr-3 h-4 w-4" />
                        Paramètres
                      </Link>
                      {isAdmin && (
                        <Link
                          href="/admin"
                          className="flex items-center py-3 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <Shield className="mr-3 h-4 w-4" />
                          Administration
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          handleLogout()
                          setIsMenuOpen(false)
                        }}
                        className="flex items-center py-3 px-4 text-red-300 hover:text-red-200 hover:bg-red-500/20 transition-all duration-300 rounded-lg w-full cursor-pointer"
                      >
                        <LogOut className="mr-3 h-4 w-4" />
                        Se déconnecter
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
