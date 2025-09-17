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

// Logo (contraste blanc sur rouge)
function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-3 group cursor-pointer">
      <div className="bg-gradient-to-r from-white via-white/70 to-white/40 text-red-700 px-3 py-2 rounded-xl font-bold text-lg tracking-tight shadow-lg flex items-center space-x-2">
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
      'from-white to-red-400',
      'from-red-100 to-red-500',
      'from-orange-100 to-orange-400',
      'from-pink-100 to-pink-400',
      'from-yellow-100 to-yellow-400'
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
        className={`${sizeClasses[size]} rounded-full object-cover border-2 border-white/30`}
      />
    )
  }
  return (
    <div className={`${sizeClasses[size]} bg-gradient-to-r ${colorClass} rounded-full flex items-center justify-center text-red-600 font-semibold border-2 border-white/30`}>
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
        sticky top-0 z-50 w-full border-b border-red-400 transition-all duration-300
        ${isScrolled ? 'shadow-lg shadow-red-900/10 border-red-300' : ''}
        bg-gradient-to-r from-red-700 via-red-600 to-red-500
      `}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>
          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-white font-medium transition-colors text-sm cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {/* Actions Desktop */}
          <div className="hidden md:flex items-center space-x-3">
            {!loading && (
              <>
                {!isAuthenticated ? (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-white/85 hover:text-white hover:bg-white/20 focus:bg-white/10 transition-all duration-200 cursor-pointer"
                    >
                      <Link href="/connexion">
                        <LogIn className="h-4 w-4 mr-2" />
                        Connexion
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      asChild
                      className="bg-gradient-to-r from-white/90 to-white/70 text-red-700 font-bold hover:from-white hover:to-red-200 shadow-lg shadow-white/10 hover:shadow-white/25"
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
                        className="flex items-center space-x-2 hover:bg-white/20 focus:bg-white/10 transition-all duration-200 cursor-pointer text-white/90"
                      >
                        <UserAvatar user={user} size="sm" />
                        <div className="flex flex-col items-start">
                          <span className="text-sm font-medium text-white">
                            {user?.firstName} {user?.lastName}
                          </span>
                          {user?.profile && (
                            <span className="text-xs text-white/70">
                              {isInfluencer && `${user.profile.username}`}
                              {isBrand && user.profile.companyName}
                              {isAdmin && user.role}
                            </span>
                          )}
                        </div>
                        <ChevronDown className="h-4 w-4 text-white/80" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-red-700/90 border-red-300 text-white shadow-lg">
                      <DropdownMenuLabel className="text-white/80">
                        Mon compte
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator className="bg-white/30" />
                      <DropdownMenuItem asChild className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                        <Link href={getDashboardUrl()}>
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                        <Link href="/profile">
                          <User className="mr-2 h-4 w-4" />
                          Mon profil
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                        <Link href="/settings">
                          <Settings className="mr-2 h-4 w-4" />
                          Paramètres
                        </Link>
                      </DropdownMenuItem>
                      {isAdmin && (
                        <DropdownMenuItem asChild className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                          <Link href="/admin">
                            <Shield className="mr-2 h-4 w-4" />
                            Administration
                          </Link>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator className="bg-white/30" />
                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="hover:bg-white/20 focus:bg-white/10 cursor-pointer text-red-200 hover:text-white"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Se déconnecter
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </>
            )}
            {loading && (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              </div>
            )}
          </div>
          {/* Mobile Button */}
          <div className="flex items-center md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>
        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/30 bg-red-600/95 backdrop-blur-sm">
            <div className="py-4 space-y-3">
              <div className="space-y-2">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-2 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-colors rounded-lg cursor-pointer"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="border-t border-white/20 my-4"></div>
              {!loading && (
                <div className="space-y-2">
                  {!isAuthenticated ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                        className="w-full justify-start text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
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
                        className="w-full justify-start bg-white/90 text-red-700 font-bold hover:bg-white hover:text-red-800 shadow-lg"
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
                      <div className="flex items-center space-x-3 px-4 py-2">
                        <UserAvatar user={user} />
                        <div>
                          <div className="text-white font-medium">
                            {user?.firstName} {user?.lastName}
                          </div>
                          <div className="text-white/70 text-xs">
                            {isInfluencer && `${user?.profile?.username}`}
                            {isBrand && user?.profile?.companyName}
                            {isAdmin && user?.role}
                          </div>
                        </div>
                      </div>
                      <Link
                        href={getDashboardUrl()}
                        className="flex items-center py-2 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-colors rounded-lg cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <LayoutDashboard className="mr-3 h-4 w-4" />
                        Dashboard
                      </Link>
                      <Link
                        href="/profile"
                        className="flex items-center py-2 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-colors rounded-lg cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <User className="mr-3 h-4 w-4" />
                        Mon profil
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center py-2 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-colors rounded-lg cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Settings className="mr-3 h-4 w-4" />
                        Paramètres
                      </Link>
                      {isAdmin && (
                        <Link
                          href="/admin"
                          className="flex items-center py-2 px-4 text-white/90 hover:text-white hover:bg-white/10 transition-colors rounded-lg cursor-pointer"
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
                        className="flex items-center py-2 px-4 text-white/70 hover:text-white hover:bg-white/10 transition-colors rounded-lg w-full cursor-pointer"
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
