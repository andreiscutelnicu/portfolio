import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import { paths } from '../../app/paths.ts'
import Monogram from '../../components/Monogram.tsx'
import { revealDelay, useScrollProgress } from '../../lib/motion.ts'
import { hall, threshold, thresholdLetterCount, thresholdWords } from './homeContent.ts'

function Arrival({ pinned }: { pinned: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const lighting = !usePrefersReducedMotion() && !pinned
  const reveal = pinned ? undefined : 'rise'

  useScrollProgress(rootRef, lighting, 'pass')

  return (
    <div
      className={`home-arrival${lighting ? ' is-lighting' : ''}`}
      data-tone={pinned ? undefined : 'dark'}
      ref={rootRef}
      style={{ '--letters': thresholdLetterCount } as CSSProperties}
    >
      <img
        className="home-arrival__image"
        src={hall.src}
        srcSet={hall.srcSet}
        sizes="100vw"
        width={hall.width}
        height={hall.height}
        alt=""
        loading="lazy"
        decoding="async"
        fetchPriority="low"
      />
      <div className="home-arrival__frame" aria-hidden="true">
        <span className="home-arrival__keystone">
          <Monogram className="home-arrival__keystone-mark" />
        </span>
      </div>

      <div className="home-arrival__content">
        <div className="home-arrival__head">
          <span className="home-arrival__rule" aria-hidden="true" />
          <p className="emporium-label">{threshold.label}</p>
          <span className="home-arrival__rule" aria-hidden="true" />
        </div>
        <h2 className="home-arrival__title" id="home-arrival-title">
          <span className="visually-hidden">{threshold.title}</span>
          <span aria-hidden="true">
            {thresholdWords.map((word) => (
              <span key={word.start}>
                <span className={`home-arrival__word${word.gilded ? ' is-gilded' : ''}`}>
                  {word.letters.map((letter, index) => (
                    <span className="home-arrival__letter" key={index} style={{ '--i': word.start + index } as CSSProperties}>
                      {letter}
                    </span>
                  ))}
                </span>{' '}
              </span>
            ))}
          </span>
        </h2>
        <p className="home-arrival__text" data-reveal={reveal} style={revealDelay(0.15)}>
          {threshold.text}
        </p>
        <div className="home-arrival__actions" data-reveal={reveal} style={revealDelay(0.3)}>
          <Link className="home-arrival__cta" to={paths.allProducts}>
            {threshold.cta}
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Arrival
