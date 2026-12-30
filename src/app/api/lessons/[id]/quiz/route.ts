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

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { quizId, selectedAnswer, isCorrect } = body

    // Record quiz attempt
    await prisma.quizAttempt.create({
      data: {
        userId: session.user.id,
        quizId,
        selectedAnswer,
        isCorrect,
        xpEarned: isCorrect ? 10 : 0,
      },
    })

    // Update user XP if correct
    if (isCorrect) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          xp: { increment: 10 },
          lastActiveAt: new Date(),
        },
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to submit quiz:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
