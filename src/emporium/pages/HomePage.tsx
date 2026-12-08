import { useRef } from 'react'
import { useDocumentTitle } from '../lib/hooks.ts'
import { useReveal } from '../lib/motion.ts'
import CollectionsVitrine from './home/CollectionsVitrine.tsx'
import HallmarkSection from './home/HallmarkSection.tsx'
import HomeHero from './home/HomeHero.tsx'
import HouseSection from './home/HouseSection.tsx'
import PrivateViewing from './home/PrivateViewing.tsx'
import ProvenanceDossier from './home/ProvenanceDossier.tsx'
import RegisterSignup from './home/RegisterSignup.tsx'
import RegisterTicker from './home/RegisterTicker.tsx'
import './home/home.css'

function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveal(rootRef)

  return (
    <div className="home" ref={rootRef}>
      <HomeHero />
      <RegisterTicker />
      <HouseSection />
      <HallmarkSection />
      <CollectionsVitrine />
      <ProvenanceDossier />
      <PrivateViewing />
      <RegisterSignup />
    </div>
  )
}

export default HomePage
