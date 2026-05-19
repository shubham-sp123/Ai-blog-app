import React, { useId } from 'react'

const Input = React.forwardRef(function Input(
    {
        label,
        type = 'text',
        className = '',
        ...props
    },
    ref
) {
    const id = useId()

    return (
        <div className="flex flex-col gap-1 w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-gray-700"
                >
                    {label}
                </label>
            )}

            <input
                type={type}
                id={id}
                ref={ref}
                {...props}
                className={`
                    w-full rounded-xl border border-slate-200
                    bg-white/90 px-4 py-3 text-sm text-slate-900
                    placeholder-slate-400 shadow-sm
                    focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20
                    disabled:cursor-not-allowed disabled:bg-slate-100
                    ${className}
                `}
            />
        </div>
    )
})

export default Input
