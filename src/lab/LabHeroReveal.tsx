import { useLayoutEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion.ts'
import { revealFrame, revealWord } from './labHeroReveal.ts'

const maskId = 'lab-hero-reveal-mask'
const revealScreens = 1.2

function LabHeroReveal() {
  const reducedMotion = usePrefersReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const wordRef = useRef<SVGPathElement>(null)

  useLayoutEffect(() => {
    const svg = svgRef.current
    const word = wordRef.current
    const hero = svg?.closest<HTMLElement>('.lab-hero')
    if (!svg || !word || !hero || reducedMotion) return

    let frame = 0
    let distance = 1
    let lastWidth = 0
    let width = 0
    let height = 0
    let fit = 1
    let coverScale = 1

    const update = () => {
      frame = 0
      const progress = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / distance))
      const { scale, drift } = revealFrame(progress, coverScale)
      const restX = (width - revealWord.width * fit) / 2 + revealWord.zoomX * fit
      const x = restX + (width / 2 - restX) * drift
      word.setAttribute(
        'transform',
        `translate(${x} ${height / 2}) scale(${fit * scale}) translate(${-revealWord.zoomX} ${-revealWord.zoomY})`,
      )
      svg.style.visibility = progress < 1 ? '' : 'hidden'
    }

    const measure = () => {
      width = window.innerWidth
      height = window.innerHeight
      if (width !== lastWidth) {
        lastWidth = width
        distance = Math.round(height * revealScreens)
        hero.style.setProperty('--lab-hero-reveal', `${distance}px`)
      }
      fit = Math.min((width * 0.86) / revealWord.width, (height * 0.32) / revealWord.height)
      coverScale = 1.15 * Math.max(width / (revealWord.stemWidth * fit), height / (revealWord.height * fit))
      update()
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    measure()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', measure)
      hero.style.removeProperty('--lab-hero-reveal')
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <svg className="lab-hero__reveal" ref={svgRef} aria-hidden="true" focusable="false">
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="#fff" />
          <path ref={wordRef} d={revealWord.path} fill="#000" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  )
}

export default LabHeroReveal
