import { useState } from 'react'

function Struggles({ content }) {
    const [activeStruggle, setActiveStruggle] = useState(0)
    const struggles = content?.items ?? []
    const currentStruggle = struggles[activeStruggle]

    if (!currentStruggle) {
        return null
    }

    return (
        <section className="struggles-section" id="struggles">
            <div className="struggles-shell">
                <div className="struggles-heading">
                    <span>{content.kicker}</span>
                    <h2>{content.title}</h2>
                    <p>{content.intro}</p>
                </div>

                <div className="struggles-layout">
                    <div className="struggles-preview-grid" aria-label="Marie Curie struggle previews">
                        {struggles.map((struggle, index) => (
                            <button
                                type="button"
                                className={`struggle-preview ${activeStruggle === index ? 'active' : ''}`}
                                key={struggle.title}
                                onClick={() => setActiveStruggle(index)}
                                aria-pressed={activeStruggle === index}
                                aria-controls="struggle-detail"
                            >
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                <strong>{struggle.title}</strong>
                                <p>{struggle.preview}</p>
                            </button>
                        ))}
                    </div>

                    <article className="struggle-detail" id="struggle-detail" aria-live="polite">
                        <div className="struggle-detail-top">
                            <span>{currentStruggle.years}</span>
                            <strong>{String(activeStruggle + 1).padStart(2, '0')}</strong>
                        </div>
                        <h3>{currentStruggle.title}</h3>
                        <p>{currentStruggle.detail}</p>
                        <div className="struggle-impact">
                            <span>Impact</span>
                            <p>{currentStruggle.impact}</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Struggles
