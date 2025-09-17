// src/app/api/auth/me/route.ts
import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    // Récupérer l'utilisateur depuis le JWT
    const currentUser = await getCurrentUser()
    
    if (!currentUser) {
      return NextResponse.json({
        success: false,
        error: 'Non authentifié'
      }, { status: 401 })
    }

    // Récupérer les détails complets de l'utilisateur depuis la base
    const user = await prisma.user.findUnique({
      where: { id: currentUser.userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        avatar: true,
        role: true,
        isActive: true,
        createdAt: true,
        lastLogin: true,
        influencer: {
          select: {
            id: true,
            username: true,
            displayName: true,
            bio: true,
            country: true,
            city: true,
            verified: true,
            totalFollowers: true,
            averageEngagement: true,
            categories: true,
            languages: true,
            
            // Réseaux sociaux
            instagramHandle: true,
            instagramFollowers: true,
            tiktokHandle: true,
            tiktokFollowers: true,
            youtubeHandle: true,
            youtubeSubscribers: true,
            
            // Tarifs
            instagramPostPrice: true,
            tiktokVideoPrice: true,
            youtubeVideoPrice: true
          }
        },
        brand: {
          select: {
            id: true,
            companyName: true,
            industry: true,
            country: true,
            website: true,
            description: true,
            logo: true,
            verified: true
          }
        }
      }
    })

    if (!user || !user.isActive) {
      return NextResponse.json({
        success: false,
        error: 'Utilisateur non trouvé ou inactif'
      }, { status: 404 })
    }

    // Formater les données pour le contexte
    const userData = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      avatar: user.avatar,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString(),
      lastLogin: user.lastLogin?.toISOString(),
      profile: user.influencer ? {
        type: 'influencer' as const,
        username: user.influencer.username,
        displayName: user.influencer.displayName,
        bio: user.influencer.bio,
        country: user.influencer.country,
        city: user.influencer.city,
        verified: user.influencer.verified,
        totalFollowers: user.influencer.totalFollowers,
        averageEngagement: user.influencer.averageEngagement,
        categories: user.influencer.categories,
        languages: user.influencer.languages,
        instagramHandle: user.influencer.instagramHandle,
        instagramFollowers: user.influencer.instagramFollowers,
        tiktokHandle: user.influencer.tiktokHandle,
        tiktokFollowers: user.influencer.tiktokFollowers,
        youtubeHandle: user.influencer.youtubeHandle,
        youtubeSubscribers: user.influencer.youtubeSubscribers,
        instagramPostPrice: user.influencer.instagramPostPrice,
        tiktokVideoPrice: user.influencer.tiktokVideoPrice,
        youtubeVideoPrice: user.influencer.youtubeVideoPrice
      } : user.brand ? {
        type: 'brand' as const,
        companyName: user.brand.companyName,
        industry: user.brand.industry,
        country: user.brand.country,
        website: user.brand.website,
        description: user.brand.description,
        logo: user.brand.logo,
        verified: user.brand.verified
      } : null
    }

    return NextResponse.json({
      success: true,
      user: userData
    })

  } catch (error: any) {
    console.error('Erreur récupération utilisateur:', error)
    
    return NextResponse.json({
      success: false,
      error: 'Erreur serveur'
    }, { status: 500 })
  }
}
