// src/app/api/auth/login/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { createSession } from '@/lib/auth'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

// Schéma de validation pour la connexion (syntaxe Zod v4)
const LoginSchema = z.object({
  email: z
    .string({ message: "L'email est requis" })
    .min(1, "L'email est requis")
    .email("Format d'email invalide"),
  password: z
    .string({ message: "Le mot de passe est requis" })
    .min(1, "Le mot de passe est requis")
    .min(6, "Le mot de passe doit contenir au moins 6 caractères")
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Validation des données d'entrée
    const validationResult = LoginSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json({
        success: false,
        error: 'Données invalides',
        details: validationResult.error.issues // 'issues' au lieu de 'errors'
      }, { status: 400 })
    }

    const { email, password } = validationResult.data

    // Vérifier si l'utilisateur existe
    const user = await prisma.user.findUnique({
      where: { 
        email: email.toLowerCase() 
      },
      select: {
        id: true,
        email: true,
        password: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        influencer: {
          select: {
            id: true,
            username: true,
            displayName: true,
            verified: true,
            totalFollowers: true
          }
        },
        brand: {
          select: {
            id: true,
            companyName: true,
            verified: true
          }
        }
      }
    })

    // Vérifier si l'utilisateur existe et est actif
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'Email ou mot de passe incorrect'
      }, { status: 401 })
    }

    if (!user.isActive) {
      return NextResponse.json({
        success: false,
        error: 'Votre compte a été désactivé. Contactez le support.'
      }, { status: 403 })
    }

    // Vérifier le mot de passe
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return NextResponse.json({
        success: false,
        error: 'Email ou mot de passe incorrect'
      }, { status: 401 })
    }

    // Créer la session JWT
    await createSession({
      id: user.id,
      email: user.email,
      role: user.role
    })

    // Mettre à jour la date de dernière connexion
    await prisma.user.update({
      where: { id: user.id },
      data: { 
        lastLogin: new Date() 
      }
    })

    // Préparer les données utilisateur à retourner (sans le mot de passe)
    const userData = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,  
      role: user.role,
      profile: user.influencer ? {
        type: 'influencer' as const,
        username: user.influencer.username,
        displayName: user.influencer.displayName,
        verified: user.influencer.verified,
        totalFollowers: user.influencer.totalFollowers
      } : user.brand ? {
        type: 'brand' as const,
        companyName: user.brand.companyName,
        verified: user.brand.verified
      } : null
    }

    return NextResponse.json({
      success: true,
      message: 'Connexion réussie',
      user: userData
    })

  } catch (error: any) {
    console.error('Erreur de connexion:', error)
    
    return NextResponse.json({
      success: false,
      error: 'Erreur serveur lors de la connexion'
    }, { status: 500 })
  }
}
