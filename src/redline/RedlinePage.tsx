import { useEffect } from 'react'
import DecodeText from './DecodeText.tsx'
import RedlineAccess from './RedlineAccess.tsx'
import RedlineAnatomy from './RedlineAnatomy.tsx'
import RedlineHero from './RedlineHero.tsx'
import RedlineIntelligence from './RedlineIntelligence.tsx'
import RedlineStatement from './RedlineStatement.tsx'
import './RedlinePage.css'

function RedlinePage() {
  useEffect(() => {
    document.title = 'REDLINE R-01 — Autonomous Environmental Intelligence'
  }, [])

  return (
    <div className="redline-page" id="top">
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
        <RedlineIntelligence />
        <RedlineStatement />
        <RedlineAccess />
      </main>

      <footer className="redline-footer">
        <a className="redline-wordmark" href="#top" aria-label="Back to top">
          <span className="redline-wordmark__mark" aria-hidden="true" />
          REDLINE
        </a>
        <p>R-01 IS A FICTIONAL PRODUCT · A DESIGN STUDY BY ANDREI SCUTELNICU</p>
        <a className="redline-footer__top" href="#top">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  )
}

export default RedlinePage
