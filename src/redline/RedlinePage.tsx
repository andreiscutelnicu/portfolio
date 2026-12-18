import { useEffect, useRef } from 'react'
import RedlineAccess from './RedlineAccess.tsx'
import RedlineBuild from './RedlineBuild.tsx'
import RedlineAnatomy from './RedlineAnatomy.tsx'
import RedlineDeployments from './RedlineDeployments.tsx'
import RedlineHeader from './RedlineHeader.tsx'
import RedlineHero from './RedlineHero.tsx'
import RedlineIntelligence from './RedlineIntelligence.tsx'
import RedlineStatement from './RedlineStatement.tsx'
import RedlineTeardown from './RedlineTeardown.tsx'
import './RedlinePage.css'
import { metaFor } from '../routeMeta.ts'
import { profile } from '../content.ts'
import { installAnchorCut } from './anchorCut.ts'

function RedlinePage() {
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = metaFor('/redline').title
  }, [])

  useEffect(() => {
    if (pageRef.current) return installAnchorCut(pageRef.current)
  }, [])

  return (
    <div className="redline-page" ref={pageRef}>
      <span className="redline-cut-line" aria-hidden="true" />
      <RedlineHeader />

      <main>
        <RedlineHero />
        <RedlineAnatomy />
        <RedlineTeardown />
        <RedlineIntelligence />
        <RedlineStatement />
        <RedlineDeployments />
        <RedlineAccess />
        <RedlineBuild />
      </main>

      <footer className="redline-footer">
        <a className="redline-wordmark" href="#overview" aria-label="REDLINE, back to top">
          <span className="redline-wordmark__mark" aria-hidden="true" />
          REDLINE
        </a>
        <p>R-01 IS A FICTIONAL PRODUCT</p>
        <a className="redline-footer__top" href="#overview">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
        <div className="redline-footer__credit">
          <p>
            A DESIGN STUDY BY <span className="redline-footer__name">{profile.name}</span>
          </p>
          <ul>
            <li>
              <a href="/"><span aria-hidden="true">←</span> PORTFOLIO</a>
            </li>
            <li>
              <a href={profile.cv} download>DOWNLOAD CV</a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}

export default RedlinePage
