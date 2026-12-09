import { useEffect } from 'react'
import RedlineAccess from './RedlineAccess.tsx'
import RedlineAnatomy from './RedlineAnatomy.tsx'
import RedlineDeployments from './RedlineDeployments.tsx'
import RedlineHeader from './RedlineHeader.tsx'
import RedlineHero from './RedlineHero.tsx'
import RedlineIntelligence from './RedlineIntelligence.tsx'
import RedlineStatement from './RedlineStatement.tsx'
import RedlineTeardown from './RedlineTeardown.tsx'
import './RedlinePage.css'
import { metaFor } from '../routeMeta.ts'

function RedlinePage() {
  useEffect(() => {
    document.title = metaFor('/redline').title
  }, [])

  return (
    <div className="redline-page">
      <RedlineHeader />

      <main>
        <RedlineHero />
        <RedlineAnatomy />
        <RedlineTeardown />
        <RedlineIntelligence />
        <RedlineStatement />
        <RedlineDeployments />
        <RedlineAccess />
      </main>

      <footer className="redline-footer">
        <a className="redline-wordmark" href="#overview" aria-label="REDLINE, back to top">
          <span className="redline-wordmark__mark" aria-hidden="true" />
          REDLINE
        </a>
        <p>R-01 IS A FICTIONAL PRODUCT · A DESIGN STUDY BY ANDREI SCUTELNICU</p>
        <a className="redline-footer__top" href="#overview">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  )
}

export default RedlinePage
