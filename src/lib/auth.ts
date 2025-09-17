// lib/auth.ts
import { jwtVerify, SignJWT } from 'jose'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'

// Types pour le payload JWT
export interface JWTPayload {
  userId: string
  email: string
  role: 'USER' | 'ADMIN' | 'SUPER_ADMIN'
  iat?: number
  exp?: number
}

// Clé secrète encodée pour jose
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET as string)

// Durée d'expiration du token (7 jours)
const JWT_EXPIRES_IN = '7d'

/**
 * Créer un JWT token
 */
export async function createJWT(payload: Omit<JWTPayload, 'iat' | 'exp'>): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRES_IN)
    .sign(JWT_SECRET)
}

/**
 * Vérifier un JWT token
 */
export async function verifyJWT(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as unknown as JWTPayload
  } catch (error) {
    console.error('JWT verification failed:', error)
    return null
  }
}

/**
 * Extraire le token depuis les cookies
 */
export function extractTokenFromCookies(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null
  
  const cookies = cookieHeader.split(';')
  const authCookie = cookies.find(cookie => 
    cookie.trim().startsWith('authToken=')
  )
  
  return authCookie ? authCookie.split('=')[1] : null
}

/**
 * Vérifier le token admin depuis une Request
 */
export async function verifyAdminToken(request: Request): Promise<JWTPayload | null> {
  try {
    // Extraire le token depuis les cookies
    const cookieHeader = request.headers.get('cookie')
    const token = extractTokenFromCookies(cookieHeader)
    
    if (!token) {
      return null
    }

    // Vérifier le JWT
    const payload = await verifyJWT(token)
    
    if (!payload) {
      return null
    }

    // Vérifier que l'utilisateur a le rôle admin
    if (!['ADMIN', 'SUPER_ADMIN'].includes(payload.role)) {
      return null
    }

    // Optionnel : Vérifier que l'utilisateur existe encore en base
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { 
        id: true, 
        role: true, 
        isActive: true 
      }
    })

    if (!user || !user.isActive || !['ADMIN', 'SUPER_ADMIN'].includes(user.role)) {
      return null
    }

    return payload
  } catch (error) {
    console.error('Admin token verification failed:', error)
    return null
  }
}

/**
 * Vérifier le token admin depuis NextRequest (pour middleware)
 */
export async function verifyAdminTokenFromNextRequest(request: NextRequest): Promise<JWTPayload | null> {
  try {
    const token = request.cookies.get('authToken')?.value
    
    if (!token) {
      return null
    }

    const payload = await verifyJWT(token)
    
    if (!payload || !['ADMIN', 'SUPER_ADMIN'].includes(payload.role)) {
      return null
    }

    return payload
  } catch (error) {
    console.error('Admin token verification from NextRequest failed:', error)
    return null
  }
}

/**
 * Obtenir l'utilisateur actuel depuis les cookies
 */
export async function getCurrentUser(): Promise<JWTPayload | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('authToken')?.value
    
    if (!token) {
      return null
    }

    return await verifyJWT(token)
  } catch (error) {
    console.error('Get current user failed:', error)
    return null
  }
}

/**
 * Créer une session (définir le cookie)
 */
export async function createSession(user: { id: string; email: string; role: 'USER' | 'ADMIN' | 'SUPER_ADMIN' }) {
  const token = await createJWT({
    userId: user.id,
    email: user.email,
    role: user.role
  })

  const cookieStore = await cookies()
  cookieStore.set('authToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 jours
    path: '/'
  })

  return token
}

/**
 * Supprimer la session (supprimer le cookie)
 */
export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('authToken')
}

/**
 * Vérifier si l'utilisateur est admin
 */
export function isAdmin(role: string): boolean {
  return ['ADMIN', 'SUPER_ADMIN'].includes(role)
}

/**
 * Vérifier si l'utilisateur est super admin
 */
export function isSuperAdmin(role: string): boolean {
  return role === 'SUPER_ADMIN'
}
