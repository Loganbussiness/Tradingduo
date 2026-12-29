'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { useState } from 'react'

export function Header() {
  const { data: session } = useSession()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Trading Duo</span>
          </Link>

          {/* Desktop Navigation */}
          {session && (
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-green-600 font-medium transition"
              >
                Learn
              </Link>
              <Link
                href="/practice"
                className="text-gray-700 hover:text-green-600 font-medium transition"
              >
                Practice
              </Link>
              <Link
                href="/leaderboard"
                className="text-gray-700 hover:text-green-600 font-medium transition"
              >
                Leaderboard
              </Link>
              <Link
                href="/profile"
                className="text-gray-700 hover:text-green-600 font-medium transition"
              >
                Profile
              </Link>
            </nav>
          )}

          {/* User Stats & Auth */}
          <div className="flex items-center space-x-4">
            {session ? (
              <>
                {/* XP Display */}
                <div className="hidden sm:flex items-center space-x-2 bg-yellow-50 px-3 py-1 rounded-full">
                  <span className="text-yellow-600">⚡</span>
                  <span className="font-semibold text-yellow-700">{session.user.name || 'User'}</span>
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 rounded-lg hover:bg-gray-100"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {mobileMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>

                {/* Sign Out Button (Desktop) */}
                <button
                  onClick={() => signOut()}
                  className="hidden md:block text-gray-600 hover:text-gray-900 transition"
                >
                  Sign out
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/auth/signin"
                  className="text-gray-700 hover:text-green-600 font-medium transition"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && session && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-3">
              <Link
                href="/"
                className="text-gray-700 hover:text-green-600 font-medium transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Learn
              </Link>
              <Link
                href="/practice"
                className="text-gray-700 hover:text-green-600 font-medium transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Practice
              </Link>
              <Link
                href="/leaderboard"
                className="text-gray-700 hover:text-green-600 font-medium transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Leaderboard
              </Link>
              <Link
                href="/profile"
                className="text-gray-700 hover:text-green-600 font-medium transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Profile
              </Link>
              <button
                onClick={() => {
                  signOut()
                  setMobileMenuOpen(false)
                }}
                className="text-left text-gray-700 hover:text-green-600 font-medium transition"
              >
                Sign out
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
