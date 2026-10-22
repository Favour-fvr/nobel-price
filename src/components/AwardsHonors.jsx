import photo31 from '../assets/hero-images/photo 31.jpeg'
import photo32 from '../assets/hero-images/photo 32.jpeg'
import photo33 from '../assets/hero-images/photo 33.jpeg'
import photo34 from '../assets/hero-images/photo 34.jpeg'
import photo35 from '../assets/hero-images/photo 35.jpeg'
import photo36 from '../assets/hero-images/photo 36.jpeg'
import photo37 from '../assets/hero-images/photo 37.jpeg'
import photo38 from '../assets/hero-images/photo 38.jpeg'
import photo39 from '../assets/hero-images/photo 39.jpeg'
import photo40 from '../assets/hero-images/photo 40.jpeg'
import photo41 from '../assets/hero-images/photo 41.jpeg'
import photo42 from '../assets/hero-images/photo 42.jpeg'
import photo43 from '../assets/hero-images/photo 43.jpeg'

const awardPhotos = {
    31: photo31,
    32: photo32,
    33: photo33,
    34: photo34,
    35: photo35,
    36: photo36,
    37: photo37,
    38: photo38,
    39: photo39,
    40: photo40,
    41: photo41,
    42: photo42,
    43: photo43,
}

function AwardPhoto({ className, number, alt }) {
    const image = awardPhotos[number]

    return (
        <div className={className}>
            {image ? (
                <>
                    <div className="awards-photo-crop">
                        <img className="awards-photo-thumb" src={image} alt={alt} />
                    </div>
                    <img className="awards-photo-preview" src={image} alt="" aria-hidden="true" />
                </>
            ) : (
                <span>Photo {number}</span>
            )}
        </div>
    )
}

function AwardsHonors({ content }) {
    if (!content) {
        return null
    }

    return (
        <section className="awards-section" id="awards" aria-labelledby="awards-title">
            <div className="awards-shell">
                <div className="awards-certificate">
                    <header className="awards-certificate-header">
                        <h2 id="awards-title">{content.title}</h2>
                        <strong>{content.subject}</strong>
                        <p>{content.subtitle}</p>
                    </header>

                    <div className="awards-certificate-grid">
                        <div className="awards-panel awards-panel-left">
                            <span className="awards-panel-label">Nobel Prizes</span>
                            <div className="awards-nobel-grid">
                                {content.nobelPrizes.map((prize, index) => (
                                    <article className="awards-nobel-card" key={prize.title}>
                                        <AwardPhoto
                                            className="awards-photo-slot"
                                            number={prize.photoNumber ?? index + 31}
                                            alt={`${prize.title} - Photo ${prize.photoNumber ?? index + 31}`}
                                        />
                                        <h3>{prize.title}</h3>
                                        <strong>{prize.year}</strong>
                                        <p>{prize.text}</p>
                                    </article>
                                ))}
                            </div>
                        </div>

                        <article className="awards-center-card">
                            <AwardPhoto
                                className="awards-feature-photo"
                                number={content.feature.photoNumber}
                                alt={`Marie Curie recognition - Photo ${content.feature.photoNumber}`}
                            />
                            <h3>{content.feature.title}</h3>
                            <p>{content.feature.text}</p>
                        </article>

                        <div className="awards-panel awards-panel-right">
                            {content.honorGroups.map((section) => (
                                <article className="awards-honor-group" key={section.group}>
                                    <span className="awards-panel-label">{section.group}</span>
                                    <div className="awards-honor-items">
                                        {section.items.map((item) => (
                                            <div className="awards-honor-item" key={`${item.title}-${item.year}`}>
                                                <AwardPhoto
                                                    className="awards-small-photo"
                                                    number={item.photoNumber}
                                                    alt={`${item.title} - Photo ${item.photoNumber}`}
                                                />
                                                <strong>{item.title}</strong>
                                                <p>{item.year}</p>
                                            </div>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    <div className="awards-bottom-row">
                        <div className="awards-panel awards-other-panel">
                            <span className="awards-panel-label">Other Honors</span>
                            <div className="awards-other-grid">
                                {content.otherHonors.map((honor) => (
                                    <article className="awards-other-card" key={honor.title}>
                                        <AwardPhoto
                                            className="awards-small-photo"
                                            number={honor.photoNumber}
                                            alt={`${honor.title} - Photo ${honor.photoNumber}`}
                                        />
                                        <h3>{honor.title}</h3>
                                        <strong>{honor.year}</strong>
                                        <p>{honor.text}</p>
                                    </article>
                                ))}
                            </div>
                        </div>

                        <blockquote className="awards-quote">
                            <p>{content.quote.text}</p>
                            <cite>{content.quote.cite}</cite>
                        </blockquote>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AwardsHonors
