'use client'

import React from 'react'
import { useSelector } from 'react-redux'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Container, Logo, LogoutBtn } from '../index'

function Header() {
    const authStatus = useSelector((state) => state.auth.status)
    const router = useRouter()
    const pathname = usePathname()

    const navItems = [
        { name: 'Home', slug: '/', active: true },
        { name: 'Login', slug: '/login', active: !authStatus },
        { name: 'Signup', slug: '/signup', active: !authStatus },
        { name: 'All Posts', slug: '/all-posts', active: authStatus },
        { name: 'Add Post', slug: '/add-post', active: authStatus },
    ]

    return (
        <header className="sticky top-0 z-50 border-b border-white/70 bg-white/75 shadow-sm shadow-slate-200/50 backdrop-blur-xl">
            <Container>
                <nav className="flex h-16 items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2">
                            <Logo />
                        </Link>
                    </div>

                    <ul className="flex items-center gap-1 sm:gap-2">
                        {navItems.map(
                            (item) =>
                                item.active && (
                                    <li key={item.name}>
                                        <button
                                            onClick={() => router.push(item.slug)}
                                            className={`
                                                rounded-full px-3 py-2 text-sm font-bold
                                                transition-all
                                                ${pathname === item.slug
                                                    ? 'bg-slate-950 text-white shadow-sm'
                                                    : 'text-slate-600 hover:bg-white hover:text-slate-950'
                                                }
                                            `}
                                        >
                                            {item.name}
                                        </button>
                                    </li>
                                )
                        )}

                        {authStatus && (
                            <li className="ml-2">
                                <LogoutBtn />
                            </li>
                        )}
                    </ul>
                </nav>
            </Container>
        </header>
    )
}

export default Header
