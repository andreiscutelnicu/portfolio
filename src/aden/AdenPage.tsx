import { useCallback, useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '../useScrollReveal.ts'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import { metaFor } from '../routeMeta.ts'
import AdenAtlas from './AdenAtlas.tsx'
import AdenColophon from './AdenColophon.tsx'
import AdenDispatch from './AdenDispatch.tsx'
import AdenEpilogue from './AdenEpilogue.tsx'
import AdenFooter from './AdenFooter.tsx'
import AdenHero from './AdenHero.tsx'
import AdenImagePlate from './AdenImagePlate.tsx'
import AdenJournal from './AdenJournal.tsx'
import AdenListeningField from './AdenListeningField.tsx'
import AdenLoadingOverlay from './AdenLoadingOverlay.tsx'
import AdenObservatory from './AdenObservatory.tsx'
import AdenPathBanner from './AdenPathBanner.tsx'
import AdenRelics from './AdenRelics.tsx'
import { useMobileScrollEffects } from './useMobileScrollEffects.ts'
import './AdenPage.css'

function AdenPage() {
  const [isLoaderVisible, setIsLoaderVisible] = useState(true)
  const hideLoader = useCallback(() => setIsLoaderVisible(false), [])
  const prefersReducedMotion = usePrefersReducedMotion()
  const pageRef = useRef<HTMLDivElement>(null)

  useScrollReveal(pageRef)
  useMobileScrollEffects(pageRef, prefersReducedMotion)

  useEffect(() => {
    document.title = metaFor('/aden').title
  }, [])

  return (
    <div className="aden-page" ref={pageRef}>
      {isLoaderVisible && <AdenLoadingOverlay onDone={hideLoader} />}
      <main inert={isLoaderVisible}>
        <AdenHero prefersReducedMotion={prefersReducedMotion} />
        <AdenPathBanner />
        <AdenImagePlate prefersReducedMotion={prefersReducedMotion} />
        <AdenAtlas />
        <AdenRelics />
        <AdenJournal />
        <AdenObservatory prefersReducedMotion={prefersReducedMotion} />
        <AdenListeningField prefersReducedMotion={prefersReducedMotion} />
        <AdenDispatch />
        <AdenEpilogue />
        <AdenColophon />
      </main>

      <AdenFooter inert={isLoaderVisible} />
    </div>
  )
}

export default AdenPage
