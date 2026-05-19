import React from 'react'

export default function Button({
    children,
    type = "button",
    className = '',
    variant = 'primary',
    ...props
}) {
    const variants = {
        primary: 'bg-slate-950 text-white hover:-translate-y-0.5 hover:bg-slate-800',
        secondary: 'border border-slate-300 bg-white text-slate-900 hover:-translate-y-0.5 hover:border-slate-500',
        danger: 'bg-rose-600 text-white hover:-translate-y-0.5 hover:bg-rose-700',
    }

    return (
        <button
            type={type}
            {...props}
            className={`
                inline-flex items-center justify-center
                rounded-full px-5 py-2.5
                text-sm font-medium
                transition-all duration-200
                shadow-sm
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500
                disabled:opacity-50 disabled:cursor-not-allowed
                ${variants[variant] || variants.primary}
                ${className}
            `}
        >
            {children}
        </button>
    )
}
