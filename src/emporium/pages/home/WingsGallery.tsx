import { useCallback, useRef, type CSSProperties, type FocusEvent } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import { useCinematic, useMediaQuery, useScrollProgress } from '../../lib/motion.ts'
import { hall, wings } from './homeContent.ts'

function WingsGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const cinematic = useCinematic()
  const reducedMotion = usePrefersReducedMotion()
  const narrow = useMediaQuery('(max-width: 56.2499em)')
  const pinned = cinematic || (narrow && !reducedMotion)

  const slide = useCallback((progress: number) => {
    const track = trackRef.current
    if (!track) return
    const travel = track.scrollWidth - track.clientWidth
    track.style.transform = `translate3d(${(-progress * travel).toFixed(1)}px, 0, 0)`
  }, [])

  useScrollProgress(sectionRef, pinned, 'pinned', slide)

  function bringIntoView(event: FocusEvent<HTMLElement>) {
    const section = sectionRef.current
    const track = trackRef.current
    if (!pinned || !section || !track) return
    const panel = (event.target as HTMLElement).closest<HTMLElement>('[data-panel]')
    if (!panel) return
    const travel = track.scrollWidth - track.clientWidth
    const progress = travel > 0 ? Math.min(1, panel.offsetLeft / travel) : 0
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + progress * (section.offsetHeight - window.innerHeight), behavior: 'instant' })
  }

  return (
    <section
      className={`home-wings${pinned ? ' is-pinned' : ''}`}
      ref={sectionRef}
      aria-labelledby="home-wings-title"
      style={{ '--panels': wings.length + 1 } as CSSProperties}
    >
      <div className="home-wings__viewport">
        <div className="home-wings__track" ref={trackRef} onFocus={bringIntoView}>
          <header className="home-wings__intro" data-panel="">
            <p className="emporium-label">The four wings</p>
            <h2 className="home-wings__title" id="home-wings-title">
              A house of rooms, each with its own weather.
            </h2>
            <p className="home-wings__lede">
              Every object is kept in the wing that suits it. Walk west to east, as visitors have always done.
            </p>
            <span className="home-wings__hint" aria-hidden="true">
              Continue
            </span>
          </header>

          {wings.map((wing, index) => {
            const image = wing.image ?? hall
            return (
              <article
                className="home-wing"
                data-panel=""
                key={wing.id}
                style={{ '--tint': wing.tint, '--focus': wing.focus } as CSSProperties}
                aria-labelledby={`home-wing-${wing.id}`}
              >
                <div className="home-wing__window">
                  <img
                    src={image.src}
                    srcSet={image.srcSet}
                    sizes="(min-width: 900px) 30vw, 75vw"
                    width={image.width}
                    height={image.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  {!wing.image && <span className="home-wing__tint" aria-hidden="true" />}
                </div>
                <div className="home-wing__copy">
                  <p className="emporium-label">
                    <span aria-hidden="true">{['I', 'II', 'III', 'IV'][index]} · </span>
                    {wing.direction}
                  </p>
                  <h3 className="home-wing__name" id={`home-wing-${wing.id}`}>
                    {wing.name}
                  </h3>
                  <p className="home-wing__text">{wing.text}</p>
                  <Link className="home-wing__link" to={paths.collection(wing.collection)}>
                    Walk through<span className="visually-hidden"> {wing.name}</span> <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WingsGallery
