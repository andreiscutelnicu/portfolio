import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import { paths } from '../../app/paths.ts'
import { getCollection, getProduct } from '../../catalog/queries.ts'
import { revealDelay, useMediaQuery } from '../../lib/motion.ts'
import { heroLot } from './homeContent.ts'

const headline = ['Extraordinary', 'Objects.', 'Unwritten', 'Histories.']

function HomeHero() {
  const vitrineRef = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const finePointer = useMediaQuery('(pointer: fine)')
  const product = getProduct(heroLot)

  useEffect(() => {
    const vitrine = vitrineRef.current
    if (!vitrine || reducedMotion || !finePointer) return

    let frame = 0
    const pointer = { x: 0, y: 0 }
    const apply = () => {
      frame = 0
      vitrine.style.setProperty('--tilt-x', pointer.x.toFixed(3))
      vitrine.style.setProperty('--tilt-y', pointer.y.toFixed(3))
    }
    const onMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1
      if (!frame) frame = requestAnimationFrame(apply)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      vitrine.style.removeProperty('--tilt-x')
      vitrine.style.removeProperty('--tilt-y')
    }
  }, [reducedMotion, finePointer])

  if (!product) return null
  const image = product.images[0]
  const collection = getCollection(product.collection)

  return (
    <section className={`home-hero${reducedMotion ? '' : ' is-armed'}`} aria-labelledby="home-hero-title">
      <div className="home-hero__copy">
        <p className="emporium-label home-hero__eyebrow" style={revealDelay(0.1)}>
          The house of extraordinary objects
        </p>
        <h1 className="home-hero__title" id="home-hero-title">
          {headline.map((word, index) => (
            <span className="home-hero__word" key={word} style={revealDelay(0.2 + index * 0.12)}>
              {word}{' '}
            </span>
          ))}
        </h1>
        <p className="home-hero__lede" style={revealDelay(0.75)}>
          EMPORIUM examines, records and places rare artefacts with their next keepers. Every lot carries our
          hallmark, and every hallmark is a promise.
        </p>
        <div className="emporium-actions home-hero__actions" style={revealDelay(0.9)}>
          <Link className="emporium-button" to={paths.allProducts}>
            View the artefacts
          </Link>
          <a className="emporium-button emporium-button--ghost" href="#private-viewings">
            Request a viewing
          </a>
        </div>
      </div>

      <figure className="home-vitrine" ref={vitrineRef}>
        <div className="home-vitrine__case">
          <span className="home-vitrine__edge home-vitrine__edge--top" aria-hidden="true" />
          <span className="home-vitrine__edge home-vitrine__edge--right" aria-hidden="true" />
          <span className="home-vitrine__edge home-vitrine__edge--bottom" aria-hidden="true" />
          <span className="home-vitrine__edge home-vitrine__edge--left" aria-hidden="true" />
          <span className="home-vitrine__corner home-vitrine__corner--tl" aria-hidden="true" />
          <span className="home-vitrine__corner home-vitrine__corner--tr" aria-hidden="true" />
          <span className="home-vitrine__corner home-vitrine__corner--bl" aria-hidden="true" />
          <span className="home-vitrine__corner home-vitrine__corner--br" aria-hidden="true" />
          <img
            className="home-vitrine__object"
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 900px) min(40vw, 34rem), 86vw"
            width={image.width}
            height={image.height}
            alt={image.alt}
            fetchPriority="high"
            decoding="async"
          />
          <span className="home-vitrine__sheen" aria-hidden="true" />
        </div>
        <figcaption className="home-vitrine__plaque">
          <span className="emporium-label">Lot {product.lot}</span>
          <Link className="home-vitrine__name" to={paths.product(product.slug)}>
            {product.name}
          </Link>
          <span className="home-vitrine__collection">{collection?.name}</span>
        </figcaption>
      </figure>
    </section>
  )
}

export default HomeHero
