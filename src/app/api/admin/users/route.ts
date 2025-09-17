// src/app/api/admin/users/route.ts
import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { verifyAdminToken } from '@/lib/auth' // À créer

export async function GET(request: Request) {
  try {
    // Vérifier les permissions admin
    const adminUser = await verifyAdminToken(request)
    if (!adminUser || !['ADMIN', 'SUPER_ADMIN'].includes(adminUser.role)) {
      return NextResponse.json({ error: 'Accès refusé' }, { status: 403 })
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        createdAt: true,
        lastLogin: true,
        influencer: {
          select: {
            username: true,
            verified: true,
            totalFollowers: true
          }
        },
        brand: {
          select: {
            companyName: true,
            verified: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ success: true, data: users })

  } catch (error) {
    console.error('Erreur récupération utilisateurs:', error)
    return NextResponse.json({
      success: false,
      error: 'Erreur serveur'
    }, { status: 500 })
  }
}

// Mettre à jour le rôle d'un utilisateur (SUPER_ADMIN seulement)
export async function PATCH(request: Request) {
  try {
    const adminUser = await verifyAdminToken(request)
    if (!adminUser || adminUser.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Seul le Super Admin peut modifier les rôles' }, { status: 403 })
    }

    const { userId, newRole } = await request.json()

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role: newRole },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true
      }
    })

    return NextResponse.json({
      success: true,
      data: updatedUser,
      message: `Rôle mis à jour vers ${newRole}`
    })

  } catch (error) {
    console.error('Erreur mise à jour rôle:', error)
    return NextResponse.json({
      success: false,
      error: 'Erreur lors de la mise à jour'
    }, { status: 500 })
  }
}
