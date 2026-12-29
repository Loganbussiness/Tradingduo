import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        xp: true,
        streak: true,
      },
      orderBy: [
        { xp: 'desc' },
        { streak: 'desc' },
      ],
      take: 50,
    })

    const leaderboard = users.map((user, index) => ({
      ...user,
      rank: index + 1,
    }))

    return NextResponse.json(leaderboard)
  } catch (error) {
    console.error('Failed to fetch leaderboard:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
