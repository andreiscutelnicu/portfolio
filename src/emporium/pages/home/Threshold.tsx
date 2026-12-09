import { useRef, type CSSProperties } from 'react'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import { useScrollProgress } from '../../lib/motion.ts'
import { manifesto, manifestoWords, manifestoLetterCount } from './homeContent.ts'

function Threshold() {
  const sectionRef = useRef<HTMLElement>(null)
  const lighting = !usePrefersReducedMotion()

  useScrollProgress(sectionRef, lighting, 'pass')

  return (
    <section
      className={`home-threshold emporium-container${lighting ? ' is-lighting' : ''}`}
      id="threshold"
      ref={sectionRef}
      aria-labelledby="home-threshold-title"
      style={{ '--letters': manifestoLetterCount } as CSSProperties}
    >
      <div className="home-threshold__head">
        <span className="home-threshold__rule" aria-hidden="true" />
        <h2 className="emporium-label" id="home-threshold-title">
          The threshold
        </h2>
        <span className="home-threshold__rule" aria-hidden="true" />
      </div>
      <p className="home-threshold__text">
        <span className="visually-hidden">{manifesto.dropCap + manifesto.text}</span>
        <span className="home-threshold__cap" aria-hidden="true">
          <span className="home-threshold__cap-letter">{manifesto.dropCap}</span>
        </span>
        <span aria-hidden="true">
          {manifestoWords.map((word) => (
            <span key={word.start}>
              <span className={`home-threshold__word${word.gilded ? ' is-gilded' : ''}`}>
                {word.letters.map((letter, index) => (
                  <span
                    className="home-threshold__letter"
                    key={index}
                    style={{ '--i': word.start + index } as CSSProperties}
                  >
                    {letter}
                  </span>
                ))}
              </span>{' '}
            </span>
          ))}
        </span>
      </p>
    </section>
  )
}

export default Threshold
