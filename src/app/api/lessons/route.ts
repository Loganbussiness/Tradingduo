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
      select: {
        xp: true,
        streak: true,
        level: true,
        hearts: true,
      },
    })

    const lessons = await prisma.lesson.findMany({
      orderBy: { order: 'asc' },
      include: {
        progress: {
          where: { userId: session.user.id },
        },
      },
    })

    const lessonsWithProgress = lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      description: lesson.description,
      category: lesson.category,
      difficulty: lesson.difficulty,
      order: lesson.order,
      completed: lesson.progress[0]?.completed || false,
    }))

    return NextResponse.json({
      lessons: lessonsWithProgress,
      user: user || { xp: 0, streak: 0, level: 1, hearts: 5 },
    })
  } catch (error) {
    console.error('Failed to fetch lessons:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
