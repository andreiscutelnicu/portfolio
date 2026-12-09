import { useRef } from 'react'
import { useDocumentTitle } from '../lib/hooks.ts'
import { useReveal } from '../lib/motion.ts'
import AssayRoom from './home/AssayRoom.tsx'
import Correspondence from './home/Correspondence.tsx'
import DoorsHero from './home/DoorsHero.tsx'
import FloorPlan from './home/FloorPlan.tsx'
import PrivateViewing from './home/PrivateViewing.tsx'
import RegisterSignup from './home/RegisterSignup.tsx'
import Threshold from './home/Threshold.tsx'
import Vitrine from './home/Vitrine.tsx'
import WingsGallery from './home/WingsGallery.tsx'
import './home/home.css'

function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveal(rootRef)

  return (
    <div className="home" ref={rootRef}>
      <DoorsHero />
      <Threshold />
      <FloorPlan />
      <WingsGallery />
      <Vitrine />
      <AssayRoom />
      <Correspondence />
      <PrivateViewing />
      <RegisterSignup />
    </div>
  )
}

export default HomePage
