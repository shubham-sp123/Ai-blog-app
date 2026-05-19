import React from 'react'

const slides = [
    {
        title: 'Design Systems',
        meta: '8 min read',
        color: 'from-emerald-400 to-cyan-500',
    },
    {
        title: 'Product Notes',
        meta: 'Fresh draft',
        color: 'from-rose-400 to-orange-400',
    },
    {
        title: 'Code Stories',
        meta: 'Editor pick',
        color: 'from-indigo-400 to-sky-500',
    },
]

function HeroSlider({ compact = false }) {
    return (
        <div className={`hero-stage ${compact ? 'hero-stage-compact' : ''}`} aria-hidden="true">
            <div className="hero-grid" />
            <div className="hero-slider">
                {slides.map((slide, index) => (
                    <article
                        className={`hero-slide hero-slide-${index + 1}`}
                        key={slide.title}
                    >
                        <div className={`hero-slide-art bg-gradient-to-br ${slide.color}`} />
                        <div className="hero-slide-content">
                            <span>{slide.meta}</span>
                            <h3>{slide.title}</h3>
                            <div className="hero-lines">
                                <i />
                                <i />
                                <i />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}

export default HeroSlider
