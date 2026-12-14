import { useEffect, useRef } from 'react'
import { skills } from '../content.ts'
import { useScrollReveal } from '../useScrollReveal.ts'
import AboutSection from './AboutSection.tsx'
import ContactSection from './ContactSection.tsx'
import GridWarp from './GridWarp.tsx'
import Hero from './Hero.tsx'
import SiteFooter from './SiteFooter.tsx'
import SiteHeader from './SiteHeader.tsx'
import Ticker from './Ticker.tsx'
import WorkSection from './WorkSection.tsx'

export default function PortfolioPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  useScrollReveal(pageRef)

  useEffect(() => {
    const page = pageRef.current
    const header = headerRef.current
    if (!page || !header) return

    const cursor = { x: 0, y: 0 }
    let cursorFrame = 0
    let scrollFrame = 0

    const handleMouseMove = (event: globalThis.MouseEvent) => {
      cursor.x = event.clientX
      cursor.y = event.clientY
      if (cursorFrame) return
      cursorFrame = requestAnimationFrame(() => {
        cursorFrame = 0
        page.style.setProperty('--cursor-x', `${cursor.x}px`)
        page.style.setProperty('--cursor-y', `${cursor.y}px`)
      })
    }

    const updateProgress = () => {
      scrollFrame = 0
      const range = document.documentElement.scrollHeight - window.innerHeight
      const progress = range > 0 ? Math.min(window.scrollY / range, 1) : 0
      header.style.setProperty('--scroll-progress', progress.toFixed(4))
    }

    const handleScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      if (cursorFrame) cancelAnimationFrame(cursorFrame)
      if (scrollFrame) cancelAnimationFrame(scrollFrame)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <div className="portfolio-page" ref={pageRef}>
      <GridWarp />
      <SiteHeader headerRef={headerRef} />

      <main id="top">
        <Hero />
        <Ticker items={skills} />
        <WorkSection />
        <AboutSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  )
}
