import { useEffect, useMemo, useState } from 'react'

function formatTickerDate(date) {
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

function BottomTicker({ content }) {
    const [now, setNow] = useState(() => new Date())
    const [clientLocation, setClientLocation] = useState(() => (
        'geolocation' in navigator ? 'Client location: requesting permission' : 'Client location: unavailable'
    ))

    useEffect(() => {
        const intervalId = window.setInterval(() => {
            setNow(new Date())
        }, 1000)

        return () => window.clearInterval(intervalId)
    }, [])

    useEffect(() => {
        if (!navigator.geolocation) {
            return undefined
        }

        let isMounted = true

        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                if (!isMounted) {
                    return
                }

                const latitude = coords.latitude.toFixed(3)
                const longitude = coords.longitude.toFixed(3)
                setClientLocation(`Client location: ${latitude}, ${longitude}`)
            },
            () => {
                if (isMounted) {
                    setClientLocation('Client location: permission needed')
                }
            },
            {
                enableHighAccuracy: false,
                maximumAge: 300000,
                timeout: 8000,
            }
        )

        return () => {
            isMounted = false
        }
    }, [])

    const tickerItems = useMemo(() => {
        const date = formatTickerDate(now)
        const time = now.toLocaleTimeString('en-US')

        return [
            date,
            time,
            clientLocation,
            ...(content?.items ?? []),
        ]
    }, [now, content, clientLocation])

    if (!content) {
        return null
    }

    function renderTickerGroup(isHidden = false) {
        return (
            <span className="ticker-group" aria-hidden={isHidden || undefined}>
                {tickerItems.map((item, index) => (
                    <span className="ticker-item" key={`${item}-${index}`}>
                        <span>{item}</span>
                        {index < tickerItems.length - 1 && <span className="ticker-separator">|</span>}
                    </span>
                ))}
            </span>
        )
    }

    return (
        <div className="ticker-bar" aria-label="Site ticker">
            <div className="ticker-track">
                {renderTickerGroup()}
                {renderTickerGroup(true)}
                {renderTickerGroup(true)}
            </div>
        </div>
    )
}

export default BottomTicker
