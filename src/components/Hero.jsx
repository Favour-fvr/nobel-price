import { useEffect, useMemo, useState } from 'react'
import MarieCurie3 from '../assets/hero-images/MarieCurie3.png'
import MarieCurie4 from '../assets/hero-images/MarieCurie4.png'
import MarieCurie5 from '../assets/hero-images/MarieCurie5.png'
import MarieCurie1 from '../assets/hero-images/MarieCurie1.png'
import MarieCurie7 from '../assets/hero-images/MarieCurie7.png'

const heroImages = [
  { key: 'MarieCurie3', src: MarieCurie3 },
  { key: 'MarieCurie4', src: MarieCurie4 },
  { key: 'MarieCurie5', src: MarieCurie5 },
  { key: 'MarieCurie1', src: MarieCurie1 },
  { key: 'MarieCurie7', src: MarieCurie7 },
];
const heroImageLibrary = Object.fromEntries(heroImages.map((image) => [image.key, image.src]))
const visitorCountKey = 'marie-curie-visitor-count';
const visitorSessionKey = 'marie-curie-visit-counted';

function getVisitorCount() {
    const savedCount = Number(localStorage.getItem(visitorCountKey))

    if (sessionStorage.getItem(visitorSessionKey)) {
        return Number.isFinite(savedCount) ? savedCount : 0
    }

    const nextCount = (Number.isFinite(savedCount) ? savedCount : 0) + 1
    localStorage.setItem(visitorCountKey, String(nextCount))
    sessionStorage.setItem(visitorSessionKey, 'true')
    return nextCount
}

function resolveHeroImage(image) {
    return {
        ...image,
        src: heroImageLibrary[image.key] ?? null,
    }
}

function Hero({ content }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [visitorCount] = useState(getVisitorCount)
    const images = useMemo(
        () => content?.images?.map(resolveHeroImage).filter((image) => image.src) ?? [],
        [content]
    )
    const [selectedImageKey, setSelectedImageKey] = useState(null)
    const selectedImage = images.find((image) => image.key === selectedImageKey) ?? images[0]
    const menuItems = useMemo(() => content?.menu ?? [], [content])
    const menuTargets = useMemo(
        () => Object.fromEntries(menuItems.map((item) => [item.label, item.target])),
        [menuItems]
    )
    const homeTarget = menuItems[0]?.target ?? 'home'
    const [activeTarget, setActiveTarget] = useState(homeTarget)

    useEffect(() => {
        if (!menuItems.length) {
            return undefined
        }

        const targetIds = [...new Set(Object.values(menuTargets))]
        const sections = targetIds.map((targetId) => document.getElementById(targetId)).filter(Boolean)

        function updateActiveTarget() {
            const viewportPoint = window.innerHeight * 0.38
            const currentSection = sections.reduce((activeSection, section) => {
                const rect = section.getBoundingClientRect()

                if (rect.top <= viewportPoint && rect.bottom > viewportPoint) {
                    return section
                }

                return activeSection
            }, sections[0])

            if (currentSection) {
                setActiveTarget(currentSection.id)
            }
        }

        updateActiveTarget()
        window.addEventListener('scroll', updateActiveTarget, { passive: true })
        window.addEventListener('resize', updateActiveTarget)

        return () => {
            window.removeEventListener('scroll', updateActiveTarget)
            window.removeEventListener('resize', updateActiveTarget)
        }
    }, [menuItems, menuTargets])

    if (!content || !selectedImage) {
        return null
    }

    function handleMenuClick(item) {
        const targetId = menuTargets[item]
        const target = targetId ? document.getElementById(targetId) : null

        setIsMenuOpen(false)

        if (target) {
            setActiveTarget(targetId)
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    const activeMenuItem = menuItems.find((item) => item.target === activeTarget)

    return(
        <section className="hero-section" id="home"> 
            <header className="hero-header">
                <button
                    className="menu-button"
                    type="button"
                    aria-label="Open menu"
                    onClick={() => setIsMenuOpen(true)}
                >
                    <span></span>
                    <span></span>
                </button>

                <div className="hero-brand">
                    <span className="brand-est"></span>
                    <strong>{content.brand.nameLines.map((line) => <span key={line}>{line}<br /></span>)}</strong>
                    <span className="brand-subtitle"></span>
                </div>

                <div className="hero-visitor-counter" aria-label="Visitor count">
                    <span>Visitors</span>
                    <strong>{visitorCount.toLocaleString()}</strong>
                </div>
            </header>

            <aside className={`side-menu ${isMenuOpen ? 'open' : ''}`}>
                <div className="side-menu-top">
                    <button
                        className="side-menu-close"
                        type="button"
                        aria-label="Close menu"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        x
                    </button>
                </div>

                <div className="side-menu-brand">
                    <span>{content.brand.fullName}</span>
                    <strong>{content.brand.subtitle}</strong>
                </div>

                <nav className="side-menu-nav" aria-label="Hero navigation">
                    <span className="side-menu-label">Menu</span>
                    {menuItems.map((item) => (
                        <button
                            className={`side-menu-link ${activeMenuItem === item ? 'active' : ''}`}
                            type="button"
                            key={item.label}
                            onClick={() => handleMenuClick(item.label)}
                            aria-current={activeMenuItem?.label === item.label ? 'page' : undefined}
                        >
                            <span className="link-dot"></span>
                            {item.label}
                        </button>
                    ))}
                </nav>

            </aside>

            {isMenuOpen && (
                <button
                    className="menu-backdrop"
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setIsMenuOpen(false)}
                ></button>
            )}

            <div className="hero-thumbnails">
                {images.map((image, index) => (
                    <button
                        className={`hero-thumbnail ${selectedImage.key === image.key ? 'active' : ''}`}
                        key={image.key}
                        onClick={() => setSelectedImageKey(image.key)}
                    >
                        <img src={image.src} alt={`${content.brand.fullName} ${index + 1}`} />
                    </button>
                    ))}
            </div>  
            <div className="hero-text">
                <h1>{content.titleLines[0]}</h1>
                <br />
                <h1>{content.titleLines[1]}</h1>
                <div className="hero-dates">
                    <div>
                        <span>BORN</span>
                        <h2>{content.lifeDates.born.date}</h2>
                        <p>{content.lifeDates.born.place}</p>
                    </div>
                    <div className="date-hyphen"></div>
                    <div>
                        <span>DIED</span>
                        <h2>{content.lifeDates.died.date}</h2>
                        <p>{content.lifeDates.died.place}</p>
                    </div>
                </div>
            </div>
            <div className="hero-image-wrapper">
            <img
                className="hero-img"
                src={selectedImage.src}
                alt="Marie Curie"
                style={{
                    '--image-y': `${selectedImage.y}rem`,
                    '--image-desktop-y': `${selectedImage.desktopY ?? selectedImage.y}rem`,
                    '--image-tablet-y': `${selectedImage.tabletY ?? selectedImage.desktopY ?? selectedImage.y}rem`,
                    '--image-mobile-y': `${selectedImage.mobileY ?? 0}rem`,
                    '--image-mobile-x': `${selectedImage.mobileX ?? 0}rem`,
                    '--image-mobile-scale': selectedImage.mobileScale ?? 1,
                    '--image-x': `${selectedImage.x}rem`,
                    '--image-scale': selectedImage.scale,
                }}
                />
            </div>
        </section>
    )
}

export default Hero
