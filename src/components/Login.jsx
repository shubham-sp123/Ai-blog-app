'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import authService from '../services/auth'
import { useDispatch } from 'react-redux'
import { login as authLogin } from '../store/authSlice'
import { Input, Button, HeroSlider, Logo } from './index'

function Login() {
    const [error, setError] = useState('')
    const { register, handleSubmit } = useForm()
    const dispatch = useDispatch()
    const router = useRouter()

    const login = async (data) => {
        setError('')
        try {
            const session = await authService.login(data)
            if (session) {
                const userData = await authService.getCurrentUser()
                if (userData) dispatch(authLogin({ userData }))
                router.push('/')
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className="grid min-h-screen items-center gap-8 px-4 py-10 lg:grid-cols-[1fr_1.05fr] lg:px-10">
            <div className="hidden lg:block">
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
                    Welcome back
                </p>
                <h1 className="mt-5 max-w-xl text-5xl font-black leading-tight text-slate-950">
                    Step back into your writing room
                </h1>
                <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
                    Continue publishing, polishing, and managing your blog from a cleaner dashboard.
                </p>
                <HeroSlider compact />
            </div>

            <div className="mx-auto w-full max-w-md rounded-[28px] border border-white/80 bg-white/85 p-7 shadow-2xl shadow-slate-300/40 backdrop-blur">
                <div className="mb-7 flex flex-col gap-3">
                    <Logo />
                    <div>
                        <h2 className="text-2xl font-black text-slate-950">
                            Sign in
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">
                            Don&apos;t have an account?{' '}
                            <Link
                                href="/signup"
                                className="font-bold text-emerald-700 hover:underline"
                            >
                                Sign up
                            </Link>
                        </p>
                    </div>
                </div>

                {error && (
                    <p className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit(login)} className="space-y-4">
                    <Input
                        label="Email"
                        placeholder="Enter your email"
                        type="email"
                        {...register('email', {
                            required: true,
                            validate: {
                                matchPatern: (value) =>
                                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                    'Email address must be a valid address',
                            },
                        })}
                    />

                    <Input
                        label="Password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        {...register("password", {
                            required: true,
                        })}
                    />
                    <Button type="submit" className="w-full">
                        Sign in
                    </Button>
                </form>
            </div>
        </div>
    )
}

export default Login
