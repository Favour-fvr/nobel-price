import { useState } from 'react'

import photo11 from '../assets/hero-images/photo 11.jpeg'
import photo12 from '../assets/hero-images/photo 12.jpeg'
import photo13 from '../assets/hero-images/photo 13.jpeg'
import photo14 from '../assets/hero-images/photo 14.jpeg'
import photo15 from '../assets/hero-images/photo 15.jpeg'
import photo16 from '../assets/hero-images/photo 16.jpeg'
import photo17 from '../assets/hero-images/photo 17.jpeg'
import photo18 from '../assets/hero-images/photo 18.jpeg'
import photo19 from '../assets/hero-images/photo 19.jpeg'
import photo20 from '../assets/hero-images/photo 20.jpeg'
import photo21 from '../assets/hero-images/photo 21.jpeg'
import photo22 from '../assets/hero-images/photo 22.jpeg'

const galleryImages = {
    photo11,
    photo12,
    photo13,
    photo14,
    photo15,
    photo16,
    photo17,
    photo18,
    photo19,
    photo20,
    photo21,
    photo22,
}

function Gallery({ content }) {
    const [selectedPhoto, setSelectedPhoto] = useState(null)
    const galleryItems = content?.items ?? []

    if (!content || !galleryItems.length) {
        return null
    }

    return (
        <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
            <div className="gallery-shell">
                <header className="gallery-heading">
                    <h2 id="gallery-title">{content.title}</h2>
                    <div className="gallery-divider" aria-hidden="true">
                        <span></span>
                    </div>
                    <p>
                        {content.intro}
                    </p>
                </header>

                <div className="gallery-grid">
                    {galleryItems.map(({ title, description, imageKey, number }) => {
                        const image = galleryImages[imageKey]

                        return (
                        <article className="gallery-card" key={title}>
                            <button
                                className="gallery-photo-slot"
                                type="button"
                                onClick={() => {
                                    if (image) {
                                        setSelectedPhoto({ title, description, image, number })
                                    }
                                }}
                                aria-label={`Open Photo ${number}: ${title}`}
                            >
                                {image ? (
                                    <img src={image} alt={`${title} - Photo ${number}`} />
                                ) : (
                                    <span>Photo {number}</span>
                                )}
                            </button>
                            <div className="gallery-card-copy">
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                        </article>
                        )
                    })}
                </div>
            </div>

            {selectedPhoto && (
                <div className="gallery-modal-layer" role="presentation">
                    <button
                        className="gallery-modal-backdrop"
                        type="button"
                        aria-label="Close gallery photo"
                        onClick={() => setSelectedPhoto(null)}
                    ></button>

                    <div className="gallery-modal" role="dialog" aria-modal="true" aria-labelledby="gallery-modal-title">
                        <button
                            className="gallery-modal-close"
                            type="button"
                            aria-label="Close gallery photo"
                            onClick={() => setSelectedPhoto(null)}
                        >
                            x
                        </button>
                        <img src={selectedPhoto.image} alt={`${selectedPhoto.title} - Photo ${selectedPhoto.number}`} />
                        <h3 className="gallery-modal-title" id="gallery-modal-title">{selectedPhoto.title}</h3>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Gallery
