import { useCallback, useRef } from 'react'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import { useScrollProgress } from '../../lib/motion.ts'
import { manifesto } from './homeContent.ts'

const words = manifesto.text.split(' ')
const gilded = new Set(manifesto.gilded)

function isGilded(word: string) {
  return gilded.has(word.replace(/[^a-z]/gi, '').toLowerCase())
}

function Threshold() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const lighting = !usePrefersReducedMotion()

  const light = useCallback((progress: number) => {
    const spans = textRef.current?.querySelectorAll<HTMLElement>('[data-word]')
    if (!spans) return
    const lit = Math.round(progress * 1.15 * spans.length)
    spans.forEach((span, index) => span.classList.toggle('is-lit', index < lit))
  }, [])

  useScrollProgress(sectionRef, lighting, 'pass', light)

  return (
    <section
      className={`home-threshold emporium-container${lighting ? ' is-lighting' : ''}`}
      id="threshold"
      ref={sectionRef}
      aria-labelledby="home-threshold-title"
    >
      <div className="home-threshold__head">
        <span className="home-threshold__rule" aria-hidden="true" />
        <h2 className="emporium-label" id="home-threshold-title">
          The threshold
        </h2>
        <span className="home-threshold__rule" aria-hidden="true" />
      </div>
      <p className="home-threshold__text" ref={textRef}>
        <span className="home-threshold__cap" aria-hidden="true">
          {manifesto.dropCap}
        </span>
        <span className="visually-hidden">{manifesto.dropCap}</span>
        {words.map((word, index) => (
          <span key={index}>
            <span className={`home-threshold__word${isGilded(word) ? ' is-gilded' : ''}`} data-word="">
              {word}
            </span>{' '}
          </span>
        ))}
      </p>
    </section>
  )
}

export default Threshold
