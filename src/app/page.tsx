'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Header } from '@/components/Header'

interface Lesson {
  id: string
  title: string
  description: string
  category: string
  difficulty: number
  order: number
  completed: boolean
}

interface UserStats {
  xp: number
  streak: number
  level: number
  hearts: number
}

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [userStats, setUserStats] = useState<UserStats>({ xp: 0, streak: 0, level: 1, hearts: 5 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  useEffect(() => {
    if (session) {
      fetchLessons()
    }
  }, [session])

  const fetchLessons = async () => {
    try {
      const response = await fetch('/api/lessons')
      if (response.ok) {
        const data = await response.json()
        setLessons(data.lessons)
        setUserStats(data.user)
      }
    } catch (error) {
      console.error('Failed to fetch lessons:', error)
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const categoryIcons: Record<string, string> = {
    basics: '📚',
    technical: '📊',
    risk: '🛡️',
    psychology: '🧠',
    strategy: '♟️',
  }

  const categoryColors: Record<string, string> = {
    basics: 'bg-blue-500',
    technical: 'bg-purple-500',
    risk: 'bg-orange-500',
    psychology: 'bg-pink-500',
    strategy: 'bg-green-500',
  }

  // Calculate lock status for each lesson
  const sortedLessons = [...lessons].sort((a, b) => a.order - b.order)
  const completedLessons = sortedLessons.filter((l) => l.completed)

  // A lesson is unlocked if all previous lessons are completed
  const isLessonUnlocked = (lesson: Lesson) => {
    if (lesson.completed) return true
    const previousLessons = sortedLessons.filter((l) => l.order < lesson.order)
    return previousLessons.every((l) => l.completed)
  }

  // Calculate how many lessons need to be completed to unlock
  const getLessonsToComplete = (lesson: Lesson) => {
    const previousLessons = sortedLessons.filter((l) => l.order < lesson.order)
    const incompletePrevious = previousLessons.filter((l) => !l.completed)
    return incompletePrevious.length
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {session.user.name || 'Trader'}!
          </h1>
          <p className="text-gray-600">Continue your trading journey</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">XP Earned</p>
                <p className="text-2xl font-bold text-gray-900">{userStats.xp}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🔥</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Current Streak</p>
                <p className="text-2xl font-bold text-gray-900">{userStats.streak} days</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✅</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Lessons Completed</p>
                <p className="text-2xl font-bold text-gray-900">
                  {lessons.filter((l) => l.completed).length} / {lessons.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Path */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Your Learning Path</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedLessons.map((lesson) => {
              const isUnlocked = isLessonUnlocked(lesson)
              const lessonsToComplete = getLessonsToComplete(lesson)
              const isCurrent = !lesson.completed && isUnlocked

              return (
                <button
                  key={lesson.id}
                  onClick={() => isUnlocked && router.push(`/lesson/${lesson.id}`)}
                  disabled={!isUnlocked}
                  className={`text-left p-6 rounded-xl border-2 transition-all relative ${
                    lesson.completed
                      ? 'bg-green-50 border-green-500'
                      : isCurrent
                      ? 'bg-white border-green-400 ring-4 ring-green-100'
                      : isUnlocked
                      ? 'bg-white border-gray-200 hover:border-green-300'
                      : 'bg-gray-100 border-gray-300 opacity-60 cursor-not-allowed'
                  }`}
                >
                  {/* Lesson number badge */}
                  <div className={`absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    lesson.completed ? 'bg-green-500 text-white' : isCurrent ? 'bg-green-400 text-white' : 'bg-gray-400 text-white'
                  }`}>
                    {lesson.order}
                  </div>

                  {/* Lock icon for locked lessons */}
                  {!isUnlocked && (
                    <div className="absolute top-3 right-3 text-2xl">🔒</div>
                  )}

                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={`w-12 h-12 ${categoryColors[lesson.category]} rounded-lg flex items-center justify-center text-white text-xl ${
                        !isUnlocked ? 'opacity-50' : ''
                      }`}
                    >
                      {categoryIcons[lesson.category]}
                    </div>
                    {lesson.completed && (
                      <span className="text-green-500 text-2xl">✓</span>
                    )}
                  </div>

                  <h3 className={`font-semibold mb-2 ${!isUnlocked ? 'text-gray-500' : 'text-gray-900'}`}>{lesson.title}</h3>
                  <p className={`text-sm mb-3 ${!isUnlocked ? 'text-gray-400' : 'text-gray-600'}`}>{lesson.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        {[...Array(lesson.difficulty)].map((_, i) => (
                          <span key={i} className={isUnlocked ? 'text-yellow-400' : 'text-gray-300'}>★</span>
                        ))}
                      </div>
                      <span className={`text-xs ${isUnlocked ? 'text-gray-500' : 'text-gray-400'}`}>Difficulty {lesson.difficulty}</span>
                    </div>
                    <span className={`text-xs capitalize ${isUnlocked ? 'text-gray-500' : 'text-gray-400'}`}>{lesson.category}</span>
                  </div>

                  {/* Current lesson indicator */}
                  {isCurrent && (
                    <div className="mt-3 text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded inline-block">
                      Current Lesson
                    </div>
                  )}

                  {/* Lock message */}
                  {!isUnlocked && lessonsToComplete > 0 && (
                    <div className="mt-3 text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-1 rounded inline-block">
                      Complete {lessonsToComplete} more lesson{lessonsToComplete > 1 ? 's' : ''} to unlock
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
