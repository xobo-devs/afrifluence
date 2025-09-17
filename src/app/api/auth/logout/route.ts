// src/app/api/auth/logout/route.ts
import { NextResponse } from 'next/server'
import { deleteSession, getCurrentUser } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    // Vérifier si l'utilisateur est connecté
    const user = await getCurrentUser()
    
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'Aucune session active trouvée'
      }, { status: 401 })
    }

    // Supprimer la session
    await deleteSession()

    return NextResponse.json({
      success: true,
      message: 'Déconnexion réussie'
    })

  } catch (error: any) {
    console.error('Erreur de déconnexion:', error)
    
    return NextResponse.json({
      success: false,
      error: 'Erreur lors de la déconnexion'
    }, { status: 500 })
  }
}

// Aussi supporté en GET pour les liens de déconnexion
export async function GET(request: Request) {
  return POST(request)
}
