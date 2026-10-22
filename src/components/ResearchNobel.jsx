import { useState } from 'react'

function ResearchNobel({ content }) {
    const [activePrize, setActivePrize] = useState(0)
    const [activeDiscovery, setActiveDiscovery] = useState(0)
    const nobelPrizes = content?.nobelPrizes ?? []
    const discoveries = content?.discoveries ?? []
    const methods = content?.methods ?? []
    const stats = content?.stats ?? []

    if (!content || !nobelPrizes.length || !discoveries.length) {
        return null
    }

    return (
        <section className="research-section" id="research" aria-labelledby="research-title">
            <div className="research-shell">
                <header className="research-heading">
                    <span>Scientific Legacy</span>
                    <h2 id="research-title">{content.title}</h2>
                    <p>{content.intro}</p>
                </header>

                <div className="research-stats" aria-label="Marie Curie research facts">
                    {stats.map(({ number, label, sub }) => (
                        <div className="research-stat" key={label}>
                            <strong>{number}</strong>
                            <span>{label}</span>
                            <p>{sub}</p>
                        </div>
                    ))}
                </div>

                <div className="research-layout">
                    <div className="research-panel research-panel-light">
                        <div className="research-panel-heading">
                            <span>Recognition</span>
                            <h3>The Nobel Prizes</h3>
                        </div>

                        <div className="research-prize-grid">
                            {nobelPrizes.map((prize, index) => (
                                <button
                                    className={`research-prize-card ${activePrize === index ? 'active' : ''}`}
                                    type="button"
                                    key={prize.field}
                                    onClick={() => setActivePrize(index)}
                                    aria-pressed={activePrize === index}
                                >
                                    <span className="research-prize-year">{prize.year}</span>
                                    <strong>{prize.field}</strong>
                                    <p>{prize.shared}</p>
                                </button>
                            ))}
                        </div>

                        <article className="research-detail" aria-live="polite">
                            <span>{nobelPrizes[activePrize].year}</span>
                            <h4>{nobelPrizes[activePrize].field}</h4>
                            <p>{nobelPrizes[activePrize].reason}</p>
                            <div className="research-detail-grid">
                                <section>
                                    <h5>Research Taken</h5>
                                    <p>{nobelPrizes[activePrize].research}</p>
                                </section>
                                <section>
                                    <h5>How She Achieved It</h5>
                                    <p>{nobelPrizes[activePrize].process}</p>
                                </section>
                                <section>
                                    <h5>Why It Mattered</h5>
                                    <p>{nobelPrizes[activePrize].legacy}</p>
                                </section>
                            </div>
                            <strong>{nobelPrizes[activePrize].highlight}</strong>
                        </article>
                    </div>

                    <div className="research-panel research-panel-dark">
                        <div className="research-panel-heading">
                            <span>Discoveries</span>
                            <h3>Key Scientific Work</h3>
                        </div>

                        <div className="research-discovery-list">
                            {discoveries.map((discovery, index) => (
                                <button
                                    className={`research-discovery ${activeDiscovery === index ? 'active' : ''}`}
                                    type="button"
                                    key={discovery.name}
                                    onClick={() => setActiveDiscovery(index)}
                                    aria-pressed={activeDiscovery === index}
                                >
                                    <span>{discovery.year}</span>
                                    <strong>{discovery.name}</strong>
                                </button>
                            ))}
                        </div>

                        <article className="research-dark-detail" aria-live="polite">
                            <h4>{discoveries[activeDiscovery].name}</h4>
                            <p>{discoveries[activeDiscovery].detail}</p>
                            <strong>{discoveries[activeDiscovery].impact}</strong>
                        </article>
                    </div>
                </div>

                <div className="research-methodology">
                    <div className="research-methodology-heading">
                        <span>Method</span>
                        <h3>{content.methodology.title}</h3>
                        <p>{content.methodology.intro}</p>
                    </div>

                    <div className="research-methods" aria-label="Marie Curie research methods">
                        {methods.map(({ title, text }) => (
                            <article className="research-method" key={title}>
                                <span></span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ResearchNobel
