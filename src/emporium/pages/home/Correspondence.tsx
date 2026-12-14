import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import Monogram from '../../components/Monogram.tsx'
import { revealDelay } from '../../lib/motion.ts'
import { letters } from './homeContent.ts'

function Postmark({ dateLetter }: { dateLetter: string }) {
  const ring = `${useId()}-ring`

  return (
    <svg className="home-letter__postmark" viewBox="0 0 160 90" aria-hidden="true" focusable="false">
      <defs>
        <path id={ring} d="M45 45m-31 0a31 31 0 1 1 62 0a31 31 0 1 1 -62 0" />
      </defs>
      <circle cx="45" cy="45" r="40" />
      <circle cx="45" cy="45" r="24" />
      <text className="home-letter__postmark-ring">
        <textPath href={`#${ring}`} startOffset="2%">
          RECEIVED · EMPORIUM · BY HAND ·
        </textPath>
      </text>
      <text className="home-letter__postmark-letter" x="45" y="53">
        {dateLetter}
      </text>
      <path d="M92 30q8-6 16 0t16 0t16 0t16 0M92 45q8-6 16 0t16 0t16 0t16 0M92 60q8-6 16 0t16 0t16 0t16 0" />
    </svg>
  )
}

function Correspondence() {
  const [openedLetters, setOpenedLetters] = useState<Set<string>>(new Set())
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const observer = new IntersectionObserver(
      (entries) => {
        const arrived = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement)
        if (arrived.length === 0) return
        arrived.forEach((item) => observer.unobserve(item))
        setOpenedLetters((current) => {
          const next = new Set(current)
          arrived.forEach((item) => next.add(item.dataset.from ?? ''))
          return next
        })
      },
      { threshold: 0.6 },
    )
    list.querySelectorAll('li').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="home-letters emporium-container" aria-labelledby="home-letters-title">
      <header className="home-letters__head">
        <p className="emporium-label" data-reveal="rise">
          Correspondence
        </p>
        <h2 className="home-letters__title" id="home-letters-title" data-reveal="rise" style={revealDelay(0.1)}>
          Letters from keepers.
        </h2>
      </header>
      <ul className="home-letters__list" ref={listRef}>
        {letters.map((letter, index) => (
          <li
            className={`home-letter${openedLetters.has(letter.from) ? ' is-open' : ''}`}
            key={letter.from}
            data-from={letter.from}
            style={{ '--emporium-delay': `${index * 0.18}s`, '--tilt': `${letter.tilt}deg` } as CSSProperties}
          >
            <span className="home-letter__flap" aria-hidden="true">
              <span className="home-letter__seal">
                {['left', 'right'].map((half) => (
                  <span key={half} className={`home-letter__seal-half home-letter__seal-half--${half}`}>
                    <Monogram className="home-letter__seal-mark" />
                  </span>
                ))}
              </span>
            </span>
            <Postmark dateLetter={letter.dateLetter} />
            <figure className="home-letter__body">
              <p className="home-letter__dateline" aria-hidden="true">
                Entered in the register · {letter.dateLetter}
              </p>
              <blockquote className="home-letter__quote">
                <p>{letter.quote}</p>
              </blockquote>
              <figcaption className="home-letter__from">
                <svg className="home-letter__flourish" viewBox="0 0 60 12" aria-hidden="true" focusable="false">
                  <path d="M1 6c10-7 18 7 28 0s18-7 30 0" />
                </svg>
                {letter.from}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Correspondence
