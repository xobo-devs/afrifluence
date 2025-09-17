// src/app/api/influencers/register/route.ts
import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
// ⭐ IMPORT DES ENUMS PRISMA
import { ContentStyle, VideoStyle } from '@prisma/client'

// Fonctions de transformation corrigées avec types Prisma
function transformContentStyle(styles: string[]): ContentStyle[] {
  const mapping: Record<string, ContentStyle> = {
    'Comedy': ContentStyle.COMEDY,
    'Educational': ContentStyle.EDUCATIONAL, 
    'Lifestyle': ContentStyle.LIFESTYLE,
    'Fitness': ContentStyle.FITNESS,
    'Beauty': ContentStyle.BEAUTY,
    'Tech': ContentStyle.TECH,
    'Food': ContentStyle.FOOD,
    'Travel': ContentStyle.TRAVEL,
    'Music': ContentStyle.MUSIC,
    'Fashion': ContentStyle.FASHION,
    'Gaming': ContentStyle.GAMING,
    'News': ContentStyle.NEWS,
    'Business': ContentStyle.BUSINESS
  }
  
  return styles
    .map(style => mapping[style])
    .filter(Boolean) // Supprimer les valeurs undefined
}

function transformVideoStyle(styles: string[]): VideoStyle[] {
  const mapping: Record<string, VideoStyle> = {
    'Short Form': VideoStyle.SHORT_FORM,
    'Long Form': VideoStyle.LONG_FORM, 
    'Live Stream': VideoStyle.LIVE_STREAM,
    'Story Format': VideoStyle.STORY_FORMAT,
    'Tutorial': VideoStyle.TUTORIAL,
    'Review': VideoStyle.REVIEW,
    'Vlog': VideoStyle.VLOG
  }
  
  return styles
    .map(style => mapping[style])
    .filter(Boolean) // Supprimer les valeurs undefined
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      email, password, firstName, lastName, phone,
      username, displayName, bio, country, city, languages, categories,
      businessPhone, businessEmail, contentStyle, videoStyle,
      instagramHandle, instagramFollowers, tiktokHandle, tiktokFollowers,
      youtubeHandle, youtubeSubscribers, facebookHandle, facebookFollowers,
      twitterHandle, twitterFollowers, linkedinHandle, linkedinFollowers,
      instagramPostPrice, instagramStoryPrice, tiktokVideoPrice,
      youtubeVideoPrice, eventPrice
    } = body

    // ⭐ PRÉPARATION DES DONNÉES AVANT LA TRANSACTION
    const hashedPassword = await bcrypt.hash(password, 12)
    
    const totalFollowers = (instagramFollowers || 0) + 
                          (tiktokFollowers || 0) + 
                          (youtubeSubscribers || 0) +
                          (facebookFollowers || 0) +
                          (twitterFollowers || 0) +
                          (linkedinFollowers || 0)

    // ⭐ TRANSFORMATION AVEC TYPES CORRECTS
    const transformedContentStyle = contentStyle && Array.isArray(contentStyle) 
      ? transformContentStyle(contentStyle) 
      : []
      
    const transformedVideoStyle = videoStyle && Array.isArray(videoStyle)
      ? transformVideoStyle(videoStyle)
      : []

    // Nettoyer les handles des réseaux sociaux
    const cleanInstagramHandle = instagramHandle?.trim() 
      ? (instagramHandle.startsWith('@') ? instagramHandle.slice(1) : instagramHandle)
      : null
      
    const cleanTiktokHandle = tiktokHandle?.trim()
      ? (tiktokHandle.startsWith('@') ? tiktokHandle.slice(1) : tiktokHandle)
      : null
      
    const cleanYoutubeHandle = youtubeHandle?.trim()
      ? (youtubeHandle.startsWith('@') ? youtubeHandle.slice(1) : youtubeHandle)
      : null

    const cleanFacebookHandle = facebookHandle?.trim() || null
    const cleanTwitterHandle = twitterHandle?.trim()
      ? (twitterHandle.startsWith('@') ? twitterHandle.slice(1) : twitterHandle)
      : null
    const cleanLinkedinHandle = linkedinHandle?.trim() || null

    // ⭐ TRANSACTION SIMPLIFIÉE
    const result = await prisma.$transaction(async (tx) => {
      // Créer l'utilisateur
      const user = await tx.user.create({
        data: {
          email,
          password: hashedPassword,
          firstName,
          lastName,
          phone,
          role: 'USER'
        }
      })

      // Créer le profil influenceur
      const influencer = await tx.influencer.create({
        data: {
          userId: user.id,
          username,
          displayName,
          bio: bio || null,
          country,
          city: city || null,
          languages: languages || [],
          categories: categories || [],
          businessPhone,
          businessEmail: businessEmail || null,
          contentStyle: transformedContentStyle, // ✅ Maintenant correct
          videoStyle: transformedVideoStyle,     // ✅ Maintenant correct
          
          // Instagram
          instagramHandle: cleanInstagramHandle,
          instagramFollowers: instagramFollowers || 0,
          instagramUrl: cleanInstagramHandle ? `https://instagram.com/${cleanInstagramHandle}` : null,
          
          // TikTok
          tiktokHandle: cleanTiktokHandle,
          tiktokFollowers: tiktokFollowers || 0,
          tiktokUrl: cleanTiktokHandle ? `https://tiktok.com/@${cleanTiktokHandle}` : null,
          
          // YouTube
          youtubeHandle: cleanYoutubeHandle,
          youtubeSubscribers: youtubeSubscribers || 0,
          youtubeUrl: cleanYoutubeHandle ? `https://youtube.com/@${cleanYoutubeHandle}` : null,
          
          // Facebook
          facebookHandle: cleanFacebookHandle,
          facebookFollowers: facebookFollowers || 0,
          facebookUrl: cleanFacebookHandle ? `https://facebook.com/${cleanFacebookHandle}` : null,
          
          // Twitter
          twitterHandle: cleanTwitterHandle,
          twitterFollowers: twitterFollowers || 0,
          twitterUrl: cleanTwitterHandle ? `https://twitter.com/${cleanTwitterHandle}` : null,
          
          // LinkedIn
          linkedinHandle: cleanLinkedinHandle,
          linkedinFollowers: linkedinFollowers || 0,
          linkedinUrl: cleanLinkedinHandle ? `https://linkedin.com/in/${cleanLinkedinHandle}` : null,
          
          // Métriques
          totalFollowers,
          
          // Tarifs
          instagramPostPrice: instagramPostPrice ? parseFloat(instagramPostPrice.toString()) : null,
          instagramStoryPrice: instagramStoryPrice ? parseFloat(instagramStoryPrice.toString()) : null,
          tiktokVideoPrice: tiktokVideoPrice ? parseFloat(tiktokVideoPrice.toString()) : null,
          youtubeVideoPrice: youtubeVideoPrice ? parseFloat(youtubeVideoPrice.toString()) : null,
          eventPrice: eventPrice ? parseFloat(eventPrice.toString()) : null,
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              role: true
            }
          }
        }
      })

      return influencer
    }, {
      timeout: 10000, // 10 secondes de timeout
    })

    return NextResponse.json({
      success: true,
      data: result,
      message: 'Profil influenceur créé avec succès'
    })

  } catch (error: any) {
    console.error('Erreur création influenceur :', error)
    
    // Gestion des erreurs Prisma spécifiques
    if (error.code === 'P2002') {
      const field = error.meta?.target?.includes('email') ? 'email' : 'username'
      return NextResponse.json({
        success: false,
        error: `Ce ${field} est déjà utilisé`
      }, { status: 400 })
    }

    if (error.code === 'P2028') {
      return NextResponse.json({
        success: false,
        error: 'Timeout lors de l\'enregistrement. Veuillez réessayer.'
      }, { status: 408 })
    }

    return NextResponse.json({
      success: false,
      error: 'Erreur lors de la création du profil'
    }, { status: 500 })
  }
}
