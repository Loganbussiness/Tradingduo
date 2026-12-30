'use client'

import { useSession } from 'next-auth/react'
import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Header } from '@/components/Header'
import { Suspense } from 'react'

interface LessonContent {
  pages: Array<{
    title: string
    content: string
    image: string
  }>
  sections?: Array<{
    type: 'text' | 'example' | 'key-point'
    title: string
    content: string
  }>
}

interface Quiz {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

function LessonPageContent() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const params = useParams()
  const lessonId = params.id as string

  const [lesson, setLesson] = useState<any>(null)
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0)
  const [currentStep, setCurrentStep] = useState<'lesson' | 'quiz'>('lesson')
  const [currentPageIndex, setCurrentPageIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  useEffect(() => {
    if (session && lessonId) {
      setCurrentPageIndex(0)
      setCurrentQuizIndex(0)
      setCurrentStep('lesson')
      setSelectedAnswer(null)
      setShowResult(false)
      fetchLesson()
    }
  }, [session, lessonId])

  const fetchLesson = async () => {
    try {
      const response = await fetch(`/api/lessons/${lessonId}`)
      if (response.ok) {
        const data = await response.json()
        setLesson(data.lesson)
        setQuizzes(data.quizzes || [])
      }
    } catch (error) {
      console.error('Failed to fetch lesson:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswerSelect = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleSubmitAnswer = async () => {
    if (selectedAnswer === null || quizzes.length === 0) return

    const currentQuiz = quizzes[currentQuizIndex]
    const isCorrect = selectedAnswer === currentQuiz.correctAnswer
    setShowResult(true)

    try {
      await fetch(`/api/lessons/${lessonId}/quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quizId: currentQuiz.id,
          selectedAnswer,
          isCorrect,
        }),
      })
    } catch (error) {
      console.error('Failed to submit quiz:', error)
    }
  }

  const handleCompleteLesson = async () => {
    try {
      await fetch(`/api/lessons/${lessonId}/complete`, {
        method: 'POST',
      })
      router.push('/')
    } catch (error) {
      console.error('Failed to complete lesson:', error)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    )
  }

  if (!session || !lesson) {
    return null
  }

  const content = lesson.content as LessonContent

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              {currentStep === 'lesson' ? 'Lesson' : 'Quiz'}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {currentStep === 'lesson' 
                ? `Page ${currentPageIndex + 1} of ${lesson.content.pages?.length || 1}`
                : `Question ${currentQuizIndex + 1} of ${quizzes.length}`
              }
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ 
                width: currentStep === 'lesson' 
                  ? `${((currentPageIndex + 1) / (lesson.content.pages?.length || 1)) * 100}%`
                  : `${((currentQuizIndex + 1) / quizzes.length) * 100}%`
              }}
            />
          </div>
        </div>

        {/* Lesson Content */}
        {currentStep === 'lesson' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
              <p className="text-gray-600">{lesson.description}</p>
            </div>

            {lesson.content.pages && lesson.content.pages.length > 0 ? (
              <div className="p-8 bg-white rounded-xl border-2 border-gray-200">
                <div className="text-center mb-6">
                  <span className="text-6xl">{lesson.content.pages[currentPageIndex].image}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  {lesson.content.pages[currentPageIndex].title}
                </h2>
                <p className="text-lg text-gray-700 text-center leading-relaxed">
                  {lesson.content.pages[currentPageIndex].content}
                </p>
              </div>
            ) : (
              <div className="p-8 bg-white rounded-xl border-2 border-gray-200">
                <p className="text-gray-600 text-center">Lesson content coming soon...</p>
              </div>
            )}

            <div className="flex justify-between">
              <button
                onClick={() => currentPageIndex > 0 && setCurrentPageIndex(currentPageIndex - 1)}
                disabled={currentPageIndex === 0}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Back
              </button>

              {currentPageIndex < (lesson.content.pages?.length || 1) - 1 ? (
                <button
                  onClick={() => setCurrentPageIndex(currentPageIndex + 1)}
                  className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={() => setCurrentStep('quiz')}
                  className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition"
                >
                  Start Quiz
                </button>
              )}
            </div>
          </div>
        )}

        {/* Quiz */}
        {currentStep === 'quiz' && quizzes.length > 0 && (
          <div className="space-y-6">
            {/* Quiz Progress */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-600">
                Question {currentQuizIndex + 1} of {quizzes.length}
              </span>
              <div className="w-1/2 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${((currentQuizIndex + 1) / quizzes.length) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Quiz Time!</h2>
              <p className="text-lg text-gray-700">{quizzes[currentQuizIndex].question}</p>
            </div>

            <div className="space-y-3">
              {quizzes[currentQuizIndex].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    showResult
                      ? index === quizzes[currentQuizIndex].correctAnswer
                        ? 'bg-green-50 border-green-500'
                        : selectedAnswer === index
                        ? 'bg-red-50 border-red-500'
                        : 'bg-white border-gray-200'
                      : selectedAnswer === index
                      ? 'bg-green-50 border-green-500'
                      : 'bg-white border-gray-200 hover:border-green-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                        showResult
                          ? index === quizzes[currentQuizIndex].correctAnswer
                            ? 'bg-green-500 text-white'
                            : selectedAnswer === index
                            ? 'bg-red-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                          : selectedAnswer === index
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {showResult && (
              <div
                className={`p-6 rounded-xl border-2 ${
                  selectedAnswer === quizzes[currentQuizIndex].correctAnswer
                    ? 'bg-green-50 border-green-500'
                    : 'bg-red-50 border-red-500'
                }`}
              >
                <h3 className="font-semibold mb-2">
                  {selectedAnswer === quizzes[currentQuizIndex].correctAnswer ? '🎉 Correct!' : '❌ Incorrect'}
                </h3>
                <p className="text-gray-700">{quizzes[currentQuizIndex].explanation}</p>
              </div>
            )}

            {!showResult ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Check Answer
              </button>
            ) : currentQuizIndex < quizzes.length - 1 ? (
              <button
                onClick={() => {
                  setCurrentQuizIndex(currentQuizIndex + 1)
                  setSelectedAnswer(null)
                  setShowResult(false)
                }}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-xl transition"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleCompleteLesson}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-xl transition"
              >
                Complete Lesson
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default function LessonPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    }>
      <LessonPageContent />
    </Suspense>
  )
}
