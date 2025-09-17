// src/app/api/influencers/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Pour récupérer tous les influenceurs
export async function GET(request: NextRequest) {
  try {
    const influencers = await prisma.influencer.findMany({
      include: { user: true }
    })
    return NextResponse.json({ success: true, data: influencers })
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error instanceof Error ? error.message : String(error) 
    }, { status: 500 })
  }
}

// POST - Pour créer un nouvel influenceur
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const influencer = await prisma.influencer.create({
      data: body,
      include: { user: true }
    })
    return NextResponse.json({ success: true, data: influencer }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error instanceof Error ? error.message : String(error) 
    }, { status: 400 })
  }
}

