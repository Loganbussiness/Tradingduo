import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        achievements: {
          include: {
            achievement: true,
          },
        },
        lessonProgress: {
          where: { completed: true },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const allAchievements = await prisma.achievement.findMany()

    const achievementsWithStatus = allAchievements.map((achievement) => ({
      id: achievement.id,
      name: achievement.name,
      description: achievement.description,
      icon: achievement.icon,
      earned: user.achievements.some((ua) => ua.achievementId === achievement.id),
    }))

    return NextResponse.json({
      xp: user.xp,
      level: user.level,
      streak: user.streak,
      hearts: user.hearts,
      lessonsCompleted: user.lessonProgress.length,
      achievements: achievementsWithStatus,
    })
  } catch (error) {
    console.error('Failed to fetch profile:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
