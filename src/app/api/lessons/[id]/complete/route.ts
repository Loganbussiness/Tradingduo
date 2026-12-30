import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    const { id } = await params

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Update or create lesson progress
    const progress = await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: {
          userId: session.user.id,
          lessonId: id,
        },
      },
      update: {
        completed: true,
        completedAt: new Date(),
      },
      create: {
        userId: session.user.id,
        lessonId: id,
        completed: true,
        completedAt: new Date(),
      },
    })

    // Award XP for completing lesson
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        xp: { increment: 50 },
        lastActiveAt: new Date(),
      },
    })

    // Update daily progress
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    await prisma.dailyProgress.upsert({
      where: {
        userId_date: {
          userId: session.user.id,
          date: today,
        },
      },
      update: {
        lessonsCompleted: { increment: 1 },
        xpEarned: { increment: 50 },
      },
      create: {
        userId: session.user.id,
        date: today,
        lessonsCompleted: 1,
        xpEarned: 50,
      },
    })

    return NextResponse.json({ success: true, progress })
  } catch (error) {
    console.error('Failed to complete lesson:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
