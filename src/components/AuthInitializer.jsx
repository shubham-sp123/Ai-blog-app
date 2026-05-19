'use client'

import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import authService from '../services/auth'
import { login, logout } from '../store/authSlice'
import HeroSlider from './HeroSlider'

function AuthInitializer({ children }) {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [dispatch])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">
              Blog Studio
            </p>
            <h1 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
              Preparing your writing space
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Articles, drafts, and account details are loading into a cleaner workspace.
            </p>
            <div className="mt-8 h-2 w-52 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-2/3 animate-pulse rounded-full bg-emerald-500" />
            </div>
          </div>
          <HeroSlider compact />
        </div>
      </div>
    )
  }

  return children
}

export default AuthInitializer
