import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import { paths } from '../../app/paths.ts'
import { getCollection } from '../../catalog/queries.ts'
import Monogram from '../../components/Monogram.tsx'
import { formatPrice } from '../../lib/format.ts'
import { useMediaQuery } from '../../lib/motion.ts'
import LotNumber from './LotNumber.tsx'
import { hallmark, vitrine, vitrineLots } from './homeContent.ts'

const SWIPE = 48

function line(order: number): CSSProperties {
  return { '--i': order } as CSSProperties
}

function Vitrine() {
  const uid = useId()
  const [selection, setSelection] = useState({ index: 0, announce: false })
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const caseRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const swipeStart = useRef<number | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const tilting = finePointer && !reducedMotion

  const { index, announce } = selection
  const lot = vitrineLots[index]
  const count = vitrineLots.length
  const collection = getCollection(lot.collection)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  useEffect(() => {
    const tab = tabRefs.current[index]
    const strip = tab?.parentElement
    if (!tab || !strip || strip.scrollWidth <= strip.clientWidth) return
    strip.scrollTo({
      left: tab.offsetLeft - parseFloat(getComputedStyle(strip).paddingLeft),
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }, [index, reducedMotion])

  function select(next: number, options: { announce?: boolean; focus?: boolean } = {}) {
    const target = (next + count) % count
    setSelection({ index: target, announce: options.announce ?? false })
    if (options.focus) tabRefs.current[target]?.focus()
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const moves: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: count - 1,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    select(moves[event.key], { focus: true })
  }

  function applyTilt() {
    frame.current = 0
    const node = caseRef.current
    if (!node) return
    node.style.setProperty('--tilt-x', pointer.current.x.toFixed(3))
    node.style.setProperty('--tilt-y', pointer.current.y.toFixed(3))
  }

  function tilt(x: number, y: number) {
    pointer.current = { x, y }
    if (!frame.current) frame.current = requestAnimationFrame(applyTilt)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!tilting || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    tilt(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    swipeStart.current = event.pointerType === 'mouse' ? null : event.clientX
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = swipeStart.current
    swipeStart.current = null
    if (start === null) return
    const distance = event.clientX - start
    if (Math.abs(distance) > SWIPE) select(index + (distance < 0 ? 1 : -1), { announce: true })
  }

  return (
    <section
      className={`home-vitrine${tilting ? ' is-tilting' : ''}`}
      id="vitrine"
      aria-labelledby="home-vitrine-title"
      style={{ '--active': index, '--count': count } as CSSProperties}
    >
      <div className="home-vitrine__inner emporium-container">
        <header className="home-vitrine__head" data-reveal="rise">
          <p className="emporium-label">{vitrine.label}</p>
          <h2 className="home-vitrine__title" id="home-vitrine-title">
            {vitrine.title}
          </h2>
          <p className="home-vitrine__lede">{vitrine.lede}</p>
        </header>

        <div className="home-vitrine__register" data-reveal="rise">
          <p className="home-vitrine__register-label" aria-hidden="true">
            The register
          </p>
          <div className="home-vitrine__index" role="tablist" aria-label="Lots in the vitrine">
            <span className="home-vitrine__needle" aria-hidden="true" />
            {vitrineLots.map((item, itemIndex) => (
              <button
                className="home-vitrine__tab"
                type="button"
                role="tab"
                key={item.slug}
                id={`${uid}-tab-${itemIndex}`}
                aria-selected={itemIndex === index}
                aria-controls={`${uid}-panel`}
                tabIndex={itemIndex === index ? 0 : -1}
                ref={(node) => {
                  tabRefs.current[itemIndex] = node
                }}
                onClick={() => select(itemIndex)}
                onKeyDown={onTabKey}
              >
                <span className="home-vitrine__tab-lot">{item.lot}</span>
                <span className="home-vitrine__tab-name">{item.name}</span>
                <span className="home-vitrine__tab-kind">{getCollection(item.collection)?.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="home-vitrine__panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${index}`}>
          <div className="home-vitrine__stage" data-reveal="vitrine">
            <span className="home-vitrine__alcove" aria-hidden="true" />
            <div
              className="home-vitrine__case"
              ref={caseRef}
              onPointerMove={onPointerMove}
              onPointerLeave={() => tilt(0, 0)}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => {
                swipeStart.current = null
              }}
            >
              <div className="home-vitrine__cornice" aria-hidden="true">
                <span className="home-vitrine__crest">
                  <Monogram className="home-vitrine__crest-mark" />
                </span>
              </div>
              <div className="home-vitrine__cabinet">
                <div className="home-vitrine__glass">
                  <span className="home-vitrine__backboard" aria-hidden="true" />
                  <span className="home-vitrine__lamp" key={`lamp-${index}`} aria-hidden="true" />
                  <span className="home-vitrine__scale" aria-hidden="true" />
                  <span className="home-vitrine__shelf" aria-hidden="true" />
                  <span className="home-vitrine__shadow" key={`shadow-${index}`} aria-hidden="true" />
                  {vitrineLots.map((item, itemIndex) => {
                    const image = item.images[0]
                    const shown = itemIndex === index
                    return (
                      <div
                        className={`home-vitrine__artefact${shown ? ' is-shown' : ''}`}
                        key={item.slug}
                        aria-hidden={!shown}
                      >
                        <img
                          src={image.src}
                          srcSet={image.srcSet}
                          sizes="(min-width: 900px) 22rem, 70vw"
                          width={image.width}
                          height={image.height}
                          alt={shown ? image.alt : ''}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                        />
                      </div>
                    )
                  })}
                  <span className="home-vitrine__sheen" aria-hidden="true" />
                  <span className="home-vitrine__sweep" key={`sweep-${index}`} aria-hidden="true" />
                </div>
              </div>
              <div className="home-vitrine__plinth" aria-hidden="true">
                <span className="home-vitrine__plaque">
                  Lot <LotNumber value={lot.lot} />
                </span>
              </div>
            </div>

            <div className="home-vitrine__controls">
              <button
                className="home-vitrine__step"
                type="button"
                aria-label="Previous lot"
                onClick={() => select(index - 1, { announce: true })}
              >
                <span aria-hidden="true">←</span>
              </button>
              <p className="home-vitrine__count" aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span className="home-vitrine__count-rule" />
                <span>{String(count).padStart(2, '0')}</span>
              </p>
              <button
                className="home-vitrine__step"
                type="button"
                aria-label="Next lot"
                onClick={() => select(index + 1, { announce: true })}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <article className="home-vitrine__card" data-reveal="rise" aria-labelledby={`${uid}-name`}>
            <div className="home-vitrine__hallmark" aria-hidden="true">
              <span className="home-vitrine__hallmark-cell">
                <Monogram className="home-vitrine__hallmark-mark" />
              </span>
              <span className="home-vitrine__hallmark-cell">
                <LotNumber value={lot.lot} />
              </span>
              <span className="home-vitrine__hallmark-cell">{hallmark.dateLetter}</span>
            </div>

            <div className="home-vitrine__entry" key={lot.slug}>
              <p className="emporium-label home-vitrine__line" style={line(0)}>
                Lot {lot.lot} · {collection?.name}
              </p>
              <h3 className="home-vitrine__name home-vitrine__line" id={`${uid}-name`} style={line(1)}>
                {lot.name}
              </h3>
              <p className="home-vitrine__summary home-vitrine__line" style={line(2)}>
                {lot.summary}
              </p>
              <dl className="home-vitrine__specs">
                <div className="home-vitrine__line" style={line(3)}>
                  <dt>Materials</dt>
                  <dd>{lot.materials.join(' · ')}</dd>
                </div>
                <div className="home-vitrine__line" style={line(4)}>
                  <dt>Provenance</dt>
                  <dd>{lot.provenance}</dd>
                </div>
                <div className="home-vitrine__line" style={line(5)}>
                  <dt>Price</dt>
                  <dd className="home-vitrine__price">{formatPrice(lot.price)}</dd>
                </div>
              </dl>
              <div className="emporium-actions home-vitrine__line" style={line(6)}>
                <Link className="emporium-button" to={paths.product(lot.slug)}>
                  Examine<span className="visually-hidden"> {lot.name}</span>
                </Link>
                <Link className="emporium-button emporium-button--ghost" to={paths.allProducts}>
                  Every artefact
                </Link>
              </div>
            </div>
          </article>
        </div>

        <p className="visually-hidden" aria-live="polite">
          {announce ? `Lot ${lot.lot}, ${lot.name}` : ''}
        </p>
      </div>
    </section>
  )
}

export default Vitrine
