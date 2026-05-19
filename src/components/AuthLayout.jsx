'use client'

import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import HeroSlider from './HeroSlider'

function AuthLayout({ children, authentication = true }) {
    const authStatus = useSelector(state => state.auth.status)
    const router = useRouter()
    const [loader, setLoader] = useState(true)

    useEffect(() => {
        if (authentication && authStatus !== authentication) {
            router.replace('/login')
        } else if (!authentication && authStatus !== authentication) {
            router.replace('/')
        }
        setLoader(false)
    }, [authentication, authStatus, router])

    return loader ? (
        <div className="flex min-h-[70vh] items-center justify-center px-4">
            <div className="grid w-full max-w-5xl items-center gap-8 md:grid-cols-2">
                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">
                        Loading
                    </p>
                    <h1 className="mt-4 text-4xl font-black text-slate-950">
                        Opening your workspace
                    </h1>
                    <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
                        Checking your session and preparing the page.
                    </p>
                </div>
                <HeroSlider compact />
            </div>
        </div>
    ) : (
        <>{children}</>
    )
}

export default AuthLayout
