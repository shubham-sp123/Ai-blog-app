import React from 'react'
import Link from 'next/link'
import Logo from '../Logo'

function Footer() {
    return (
        <footer className="border-t border-white/70 bg-white/70 backdrop-blur-xl">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <Logo />
                        <div>
                            <p className="text-base font-black text-slate-950">Blog Studio</p>
                            <p className="mt-1 max-w-md text-sm leading-6 text-slate-600">
                                Modern writing, AI ideas, and agentic AI notes in one clean space.
                            </p>
                        </div>
                    </div>

                    <nav className="flex flex-wrap items-center gap-2">
                        <Link className="rounded-full px-3 py-2 text-sm font-bold text-slate-600 transition hover:bg-white hover:text-slate-950" href="/">
                            Home
                        </Link>
                        <Link className="rounded-full px-3 py-2 text-sm font-bold text-slate-600 transition hover:bg-white hover:text-slate-950" href="/all-posts">
                            Posts
                        </Link>
                        <Link className="rounded-full px-3 py-2 text-sm font-bold text-slate-600 transition hover:bg-white hover:text-slate-950" href="/add-post">
                            Write
                        </Link>
                    </nav>
                </div>

                <div className="mt-8 flex flex-col gap-2 border-t border-slate-200/70 pt-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; {new Date().getFullYear()} Blog Studio. All rights reserved.</p>
                    <p>Built with Next.js and PostgreSQL.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
