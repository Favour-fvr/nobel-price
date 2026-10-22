function References({ content }) {
    const references = content?.items ?? []

    if (!content || !references.length) {
        return null
    }

    return (
        <section className="references-section" id="references" aria-labelledby="references-title">
            <div className="references-shell">
                <header className="references-heading">
                    <span>{content.kicker}</span>
                    <h1 id="references-title">{content.title}</h1>
                    <p>{content.intro}</p>
                </header>

                <ol className="references-list">
                    {references.map((reference, index) => (
                        <li className="reference-line" key={reference.url}>
                            <span className="reference-number">{String(index + 1).padStart(2, '0')}</span>
                            <div className="reference-body">
                                <p className="reference-source">{reference.source}</p>
                                <h2>{reference.title}</h2>
                                <p>
                                    <strong>{reference.section}:</strong> {reference.note}
                                </p>
                                <a href={reference.url} target="_blank" rel="noreferrer">
                                    {reference.url}
                                </a>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default References
