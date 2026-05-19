'use client'

import React, { useEffect, useState } from 'react'
import authService from '../services/auth'
import postService from '../services/posts'
import { Button, Container, HeroSlider, PostCard } from '../components'
import Link from 'next/link'

function Home() {
    const [posts, setPosts] = useState([])
    const [user, setUser] = useState('')

    useEffect(() => {
        const loadHome = async () => {
            try {
                const userData = await authService.getCurrentUser()
                if (userData) setUser(userData)

                const posts = await postService.getPosts()
                if (posts) setPosts(posts.documents)
            } catch (err) {
                console.error(err)
            }
        }

        loadHome()
    }, [])

    if (user) {
        if (posts.length > 0) {
            return (
                <div className="py-10">
                    <Container>
                        <section className="mb-10 grid items-center gap-8 rounded-[28px] border border-white/70 bg-white/70 p-6 shadow-xl shadow-slate-200/60 backdrop-blur md:grid-cols-[0.9fr_1.1fr] md:p-10">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-[0.26em] text-emerald-700">
                                    Welcome back
                                </p>
                                <h1 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
                                    Read what is new today
                                </h1>
                                <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                                    Your active posts are ready in a faster, calmer Next.js blog workspace.
                                </p>
                                <div className="mt-7 flex flex-wrap gap-3">
                                    <Link href="/add-post">
                                        <Button>Write Post</Button>
                                    </Link>
                                    <Link href="/all-posts">
                                        <Button variant="secondary">All Posts</Button>
                                    </Link>
                                </div>
                            </div>
                            <HeroSlider compact />
                        </section>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <PostCard key={post.$id} {...post} />
                            ))}
                        </div>
                    </Container>
                </div>
            )
        }

        return (
            <div className="py-16">
                <Container>
                    <div className="grid items-center gap-10 rounded-[28px] border border-white/70 bg-white/75 p-8 shadow-xl shadow-slate-200/70 backdrop-blur lg:grid-cols-2">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.26em] text-rose-600">
                                Blank canvas
                            </p>
                            <h1 className="mt-4 text-4xl font-black text-slate-950">
                                Start the first story
                            </h1>
                            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                                No posts are published yet. Create a sharp first entry and let the feed come alive.
                            </p>
                            <Link className="mt-7 inline-flex" href="/add-post">
                                <Button>Write Post</Button>
                            </Link>
                        </div>
                        <HeroSlider compact />
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className="py-10 sm:py-16">
            <Container>
                <section className="grid min-h-[70vh] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
                            Modern Blog
                        </p>
                        <h1 className="mt-5 max-w-2xl text-5xl font-black leading-tight text-slate-950 sm:text-6xl">
                            Write thoughtful posts in a richer studio
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                            A Next.js and Postgres blog with a focused editor, private accounts, and a cleaner reading experience.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href="/signup">
                                <Button>Create Account</Button>
                            </Link>
                            <Link href="/login">
                                <Button variant="secondary">Sign In</Button>
                            </Link>
                        </div>
                    </div>
                    <HeroSlider />
                </section>

                {posts.length > 0 && (
                    <section className="pb-10">
                        <div className="mb-6 flex items-end justify-between gap-4">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-[0.26em] text-emerald-700">
                                    Latest posts
                                </p>
                                <h2 className="mt-2 text-3xl font-black text-slate-950">
                                    AI and agentic AI reads
                                </h2>
                            </div>
                            <Link href="/login">
                                <Button variant="secondary">Sign In to Write</Button>
                            </Link>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <PostCard key={post.$id} {...post} />
                            ))}
                        </div>
                    </section>
                )}
            </Container>
        </div>
    )
}

export default Home
