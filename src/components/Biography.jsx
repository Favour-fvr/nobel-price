import { useEffect, useRef, useState } from 'react'
import biographyImage from '../assets/hero-images/MarieCurie8.jpg'

function Biography({ content }) {
    const sectionRef = useRef(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        if (!content) {
            return undefined
        }

        const section = sectionRef.current

        if (!section) {
            return undefined
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.unobserve(entry.target)
                }
            },
            { threshold: 0.28 }
        )

        observer.observe(section)

        return () => observer.disconnect()
    }, [content])

    if (!content) {
        return null
    }

    return (
        <section
            className={`biography-section ${isVisible ? 'is-visible' : ''}`}
            id="biography"
            ref={sectionRef}
        >
            <div className="biography-content">
                <div className="biography-copy">
                    <span className="biography-kicker reveal-slide reveal-from-left">{content.kicker}</span>
                    <h2 className="reveal-slide reveal-from-left">{content.title}</h2>
                    {content.paragraphs.map((paragraph) => (
                        <p className="reveal-slide reveal-from-left" key={paragraph}>
                            {paragraph}
                        </p>
                    ))}

                    <div className="biography-details reveal-slide reveal-from-left" aria-label="Marie Curie personal details">
                        {content.personalDetails.map(({ label, value }) => (
                            <div className="biography-detail" key={label}>
                                <span>{label}</span>
                                <strong>{value}</strong>
                            </div>
                        ))}
                    </div>

                    <div className="biography-highlights reveal-slide reveal-from-left" aria-label="Marie Curie life highlights">
                        {content.highlights.map(({ year, text }) => (
                            <div className="biography-highlight" key={year}>
                                <strong>{year}</strong>
                                <span>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="biography-image-wrap reveal-slide reveal-from-right">
                    <img src={biographyImage} alt="Marie Curie" />
                </div>

                <span className="biography-vertical-text reveal-slide reveal-from-right">MARIE CURIE</span>
            </div>
        </section>
    )
}

export default Biography
