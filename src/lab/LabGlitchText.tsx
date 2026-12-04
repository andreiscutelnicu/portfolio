import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import './LabGlitchText.css'

const lines = ['Signal lost', 'somewhere in transit.']

const glitchVars = [
  '--glitch',
  '--glitch-a-shift',
  '--glitch-a-top',
  '--glitch-a-height',
  '--glitch-b-shift',
  '--glitch-b-top',
  '--glitch-b-height',
  '--glitch-skew',
]

/** Display type that tears into offset slices while the page scrolls.
 * Strength follows scroll speed and decays back to clean text once it stops. */
function LabGlitchText() {
  const rootRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion) return

    let glitch = 0
    let frameId = 0
    let lastScrollY = window.scrollY
    let lastScrollTime = performance.now()
    const set = (name: string, value: string) => root.style.setProperty(name, value)
    const clear = () => glitchVars.forEach((name) => root.style.removeProperty(name))

    function tick() {
      glitch *= 0.93
      if (glitch < 0.02) {
        glitch = 0
        frameId = 0
        clear()
        return
      }

      set('--glitch', glitch.toFixed(3))
      // Re-roll slices on random frames so the motion stutters.
      if (Math.random() < 0.6) {
        set('--glitch-a-shift', `${(Math.random() - 0.5) * 56 * glitch}px`)
        set('--glitch-a-top', `${Math.random() * 70}%`)
        set('--glitch-a-height', `${10 + Math.random() * 30}%`)
        set('--glitch-b-shift', `${(Math.random() - 0.5) * 40 * glitch}px`)
        set('--glitch-b-top', `${Math.random() * 80}%`)
        set('--glitch-b-height', `${6 + Math.random() * 20}%`)
        set('--glitch-skew', `${(Math.random() - 0.5) * 10 * glitch}deg`)
      }
      frameId = window.requestAnimationFrame(tick)
    }

    function handleScroll() {
      const now = performance.now()
      const distance = Math.abs(window.scrollY - lastScrollY)
      const elapsed = Math.max(16, now - lastScrollTime)
      lastScrollY = window.scrollY
      lastScrollTime = now
      // sqrt lifts normal scroll speeds into a clearly visible range.
      glitch = Math.max(glitch, Math.min(1, Math.sqrt(distance / elapsed / 1.2)))
      if (!frameId && glitch > 0.02) frameId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.cancelAnimationFrame(frameId)
      clear()
    }
  }, [prefersReducedMotion])

  return (
    <div className="lab-glitch" ref={rootRef}>
      <p className="lab-glitch__type">
        {lines.map((line) => (
          <span className="lab-glitch__line" key={line}>
            <span className="lab-glitch__text" data-text={line}>
              {line}
            </span>
          </span>
        ))}
      </p>
      <p className="lab-glitch__hint">Scroll faster to break the signal.</p>
    </div>
  )
}

export default LabGlitchText
