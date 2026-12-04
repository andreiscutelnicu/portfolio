import { useEffect } from 'react'
import DecodeText from './DecodeText.tsx'
import RedlineAnatomy from './RedlineAnatomy.tsx'
import RedlineHero from './RedlineHero.tsx'
import './RedlinePage.css'

function RedlinePage() {
  useEffect(() => {
    document.title = 'REDLINE R-01 — Autonomous Environmental Intelligence'
  }, [])

  return (
    <div className="redline-page">
      <header className="redline-header">
        <a className="redline-wordmark" href="/redline" aria-label="REDLINE home">
          <span className="redline-wordmark__mark" aria-hidden="true" />
          REDLINE
        </a>
        <p className="redline-header__meta">
          <DecodeText text="R-01 / AUTONOMOUS ENVIRONMENTAL INTELLIGENCE" delay={600} duration={1100} />
        </p>
        <a className="redline-header__link" href="#early-access">
          <DecodeText text="EARLY ACCESS" delay={900} /> <span aria-hidden="true">→</span>
        </a>
      </header>

      <main>
        <RedlineHero />
        <RedlineAnatomy />
      </main>
    </div>
  )
}

export default RedlinePage
