'use client'

import React, { useState } from 'react'
import authService from '../services/auth'
import { useDispatch } from 'react-redux'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { login } from '../store/authSlice'
import { Input, Logo, Button, HeroSlider } from './index'

function Signup() {
    const [error, setError] = useState('')
    const { register, handleSubmit } = useForm()
    const dispatch = useDispatch()
    const router = useRouter()

    const create = async (data) => {
        try {
            const session = await authService.createAccount(data)
            if (session) {
                const userData = await authService.getCurrentUser()
                if (userData) dispatch(login({ userData }))
                router.push('/')
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className="grid min-h-screen items-center gap-8 px-4 py-10 lg:grid-cols-[1fr_1.05fr] lg:px-10">
            <div className="hidden lg:block">
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-rose-600">
                    New account
                </p>
                <h1 className="mt-5 max-w-xl text-5xl font-black leading-tight text-slate-950">
                    Build a blog that feels alive
                </h1>
                <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
                    Create an account, publish posts, and keep your ideas organized in PostgreSQL.
                </p>
                <HeroSlider compact />
            </div>

            <div className="mx-auto w-full max-w-md rounded-[28px] border border-white/80 bg-white/85 p-7 shadow-2xl shadow-slate-300/40 backdrop-blur">
                <div className="mb-7 flex flex-col gap-3">
                    <Logo />
                    <div>
                        <h2 className="text-2xl font-black text-slate-950">
                            Create account
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">
                            Already have an account?{' '}
                            <Link
                                href="/login"
                                className="font-bold text-emerald-700 hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>

                {error && (
                    <p className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit(create)} className="space-y-4">
                    <Input
                        label="Full Name"
                        placeholder="Enter your full name"
                        {...register('name', {
                            required: true,
                        })}
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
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
                        autoComplete="new-password"
                        placeholder="Enter your password"
                        {...register('password', {
                            required: true,
                        })}
                    />

                    <Button type="submit" className="w-full">
                        Create Account
                    </Button>
                </form>
            </div>
        </div>
    )
}

export default Signup
