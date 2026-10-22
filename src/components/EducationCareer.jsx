import { useState } from 'react'

import MariePierreCurie1 from '../assets/hero-images/MariePierreCurie1.jpg'
import MariePierreCurie2 from '../assets/hero-images/MariePierreCurie2.jpg'
import Radium1 from '../assets/hero-images/Radium1.jpg'
import BoardingSchoolWarsaw from '../assets/hero-images/BoardingSchoolWarsaw.jpg'
import MarieCurieWarsaw from '../assets/hero-images/MarieCurieWarsaw.jpg'
import YoungMarieCurie from '../assets/hero-images/YoungMarieCurie.webp'
import FlyingUniversity from '../assets/hero-images/FlyingUniversity.jpg'
import FlyingUniversity2 from '../assets/hero-images/FlyingUniversity2.jpg'
import MarieCurieFlyingUniversity from '../assets/hero-images/MarieCurieFlyingUniversity.jpg'
import Sorbonne from '../assets/hero-images/Sorbonne.jpg'
import MarieCurieSorbonne from '../assets/hero-images/MarieCurieSorbonne.jpg'
import MarieCurieSorbonne2 from '../assets/hero-images/MarieCurieSorbonne2.jpg'
import MarieCurieProfessor from '../assets/hero-images/MarieCurieProfessor.webp'
import MarieCurieProfessor2 from '../assets/hero-images/MarieCurieProfessor2.webp'
import MarieCurieProfessor3 from '../assets/hero-images/MarieCurieProfessor3.jpg'


const imageLibrary = {
    mariePierreCurie1: MariePierreCurie1,
    mariePierreCurie2: MariePierreCurie2,
    radium1: Radium1,
    BoardingSchoolWarsaw,
    MarieCurieWarsaw,
    YoungMarieCurie,
    FlyingUniversity,
    FlyingUniversity2,
    MarieCurieFlyingUniversity,
    Sorbonne,
    MarieCurieSorbonne,
    MarieCurieSorbonne2,
    MarieCurieProfessor,
    MarieCurieProfessor2,
    MarieCurieProfessor3,
}

function resolveChapterImages(images = {}) {
    return {
        large: imageLibrary[images.large] ?? null,
        small: imageLibrary[images.small] ?? null,
        tall: imageLibrary[images.tall] ?? null,
    }
}

function ChapterImageSlot({ image, label, size }) {
    return (
        <div className={`chapter-image-slot chapter-image-slot-${size}`}>
            {image ? (
                <img src={image} alt={label} />
            ) : (
                <span>Image</span>
            )}
        </div>
    )
}

function EducationCareer({ chapters = [] }) {
    const [activeChapter, setActiveChapter] = useState(0)
    const resolvedChapters = chapters.map((chapter) => ({
        ...chapter,
        images: resolveChapterImages(chapter.images),
    }))
    const currentChapter = resolvedChapters[activeChapter]

    if (!currentChapter) {
        return null
    }

    function goToChapter(direction) {
        setActiveChapter((current) => {
            const nextChapter = current + direction

            if (nextChapter < 0) {
                return 0
            }

            if (nextChapter >= chapters.length) {
                return chapters.length - 1
            }

            return nextChapter
        })
    }

    return (
        <section className="chapter-section" id="education-career" aria-labelledby="education-career-title">
            <header className="education-career-heading">
                <span>Timeline</span>
                <h2 id="education-career-title">Education & Career</h2>
            </header>

            <div className="chapter-track" style={{ transform: `translateX(-${activeChapter * 100}vw)` }}>
                {resolvedChapters.map((chapter, index) => (
                    <article
                        className={`chapter-slide ${activeChapter === index ? 'active' : ''}`}
                        key={chapter.number}
                    >
                        <div className="chapter-panel">
                            <div className="chapter-copy">
                                <span className="chapter-kicker">{chapter.label}</span>
                                <p className="chapter-years">{chapter.years}</p>
                                <h2>{chapter.title}</h2>
                                <p className="chapter-place">{chapter.place}</p>
                                <p className="chapter-body">{chapter.body}</p>
                                <p className="chapter-result">{chapter.result}</p>
                            </div>

                            <div className="chapter-image-grid" aria-label="Image placeholders">
                                <ChapterImageSlot
                                    image={chapter.images.large}
                                    label={`${chapter.title} main image`}
                                    size="large"
                                />
                                <ChapterImageSlot
                                    image={chapter.images.small}
                                    label={`${chapter.title} detail image`}
                                    size="small"
                                />
                                <ChapterImageSlot
                                    image={chapter.images.tall}
                                    label={`${chapter.title} portrait image`}
                                    size="tall"
                                />
                            </div>

                            <span className="chapter-number">{chapter.number}</span>
                        </div>
                    </article>
                ))}
            </div>

            <div className="chapter-nav" aria-label="Education and career carousel controls">
                <button
                    type="button"
                    aria-label="Previous chapter"
                    onClick={() => goToChapter(-1)}
                    disabled={activeChapter === 0}
                >
                    &lt;
                </button>
                <div className="chapter-progress">
                    <span>{currentChapter.number}</span>
                    <div>
                        {resolvedChapters.map((chapter, index) => (
                            <button
                                type="button"
                                aria-label={`Go to chapter ${chapter.number}`}
                                className={activeChapter === index ? 'active' : ''}
                                key={chapter.number}
                                onClick={() => setActiveChapter(index)}
                            ></button>
                        ))}
                    </div>
                    <span>{String(resolvedChapters.length).padStart(2, '0')}</span>
                </div>
                <button
                    type="button"
                    aria-label="Next chapter"
                    onClick={() => goToChapter(1)}
                    disabled={activeChapter === chapters.length - 1}
                >
                    &gt;
                </button>
            </div>
        </section>
    )
}

export default EducationCareer
