function SiteMap({ content }) {
    const siteMapSections = content?.sections ?? []

    if (!content || !siteMapSections.length) {
        return null
    }

    return (
        <section className="site-map-section" id="site-map" aria-labelledby="site-map-title">
            <div className="site-map-shell">
                <header className="site-map-heading">
                    <span>{content.kicker}</span>
                    <h1 id="site-map-title">{content.title}</h1>
                    <p>{content.intro}</p>
                </header>

                <div className="site-map-directory">
                    {siteMapSections.map((section) => (
                        <section className="site-map-group" key={section.title}>
                            <h2>{section.title}</h2>
                            <ul>
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href}>{link.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default SiteMap
