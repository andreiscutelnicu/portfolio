import { useCallback, useEffect, useRef, type CSSProperties, type FocusEvent } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import { useCinematic, useMediaQuery, useScrollProgress } from '../../lib/motion.ts'
import { roomSlides } from './homeContent.ts'

const roomNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'] as const

function panelProgress(track: HTMLElement, panel: HTMLElement) {
  const travel = track.scrollWidth - track.clientWidth
  const inset = Number.parseFloat(getComputedStyle(track).paddingLeft) || 0
  return travel > 0 ? Math.min(1, Math.max(0, (panel.offsetLeft - inset) / travel)) : 0
}

function WingsGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const cinematic = useCinematic()
  const reducedMotion = usePrefersReducedMotion()
  const narrow = useMediaQuery('(max-width: 56.2499em)')
  const pinned = cinematic || (narrow && !reducedMotion)

  const activeRef = useRef(-1)
  const snapsRef = useRef<HTMLDivElement>(null)

  const slide = useCallback((progress: number) => {
    const track = trackRef.current
    const section = sectionRef.current
    if (!track || !section) return
    const travel = track.scrollWidth - track.clientWidth
    const offset = progress * travel
    const width = track.clientWidth
    track.style.transform = `translate3d(${(-offset).toFixed(1)}px, 0, 0)`

    let active = 0
    let nearest = Infinity
    track.querySelectorAll<HTMLElement>('[data-panel]').forEach((panel, index) => {
      const centre = panel.offsetLeft + panel.offsetWidth / 2 - offset
      const distance = Math.max(-1.5, Math.min(1.5, (centre - width / 2) / width))
      panel.style.setProperty('--d', distance.toFixed(3))
      if (Math.abs(distance) < nearest) {
        nearest = Math.abs(distance)
        active = index
      }
    })

    if (active !== activeRef.current) {
      activeRef.current = active
      section.dataset.active = String(active)
      section.style.setProperty('--glow', active > 0 ? roomSlides[active - 1].tint : 'var(--home-wings-glow)')
      section.querySelectorAll('.home-wings__rail-mark').forEach((mark, index) => {
        if (index === active - 1) mark.setAttribute('aria-current', 'true')
        else mark.removeAttribute('aria-current')
      })
    }
  }, [])

  useScrollProgress(sectionRef, pinned, 'pinned', slide)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const snaps = snapsRef.current
    if (!pinned || !section || !track || !snaps) return

    const root = document.documentElement
    root.classList.add('emporium-wings-snap')

    const place = () => {
      const range = section.offsetHeight - window.innerHeight
      const padding = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
      const panels = track.querySelectorAll<HTMLElement>('[data-panel]')
      let previous = -1
      Array.from(snaps.children as HTMLCollectionOf<HTMLElement>).forEach((mark, index) => {
        const panel = panels[index]
        const top = panel ? Math.round(panelProgress(track, panel) * range) : -1
        mark.hidden = !panel || top === previous
        mark.style.top = `${top + padding}px`
        previous = top
      })
    }

    place()
    const observer = new ResizeObserver(place)
    observer.observe(track)
    window.addEventListener('resize', place)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', place)
      root.classList.remove('emporium-wings-snap')
    }
  }, [pinned])

  function scrollToPanel(panel: HTMLElement, behavior: ScrollBehavior) {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: top + panelProgress(track, panel) * (section.offsetHeight - window.innerHeight),
      behavior,
    })
  }

  function goToRoom(index: number) {
    const panel = trackRef.current?.querySelectorAll<HTMLElement>('[data-panel]')[index + 1]
    if (panel) scrollToPanel(panel, reducedMotion ? 'instant' : 'smooth')
  }

  function bringIntoView(event: FocusEvent<HTMLElement>) {
    const target = event.target as HTMLElement
    if (!pinned || !target.matches(':focus-visible')) return
    const panel = target.closest<HTMLElement>('[data-panel]')
    if (panel) scrollToPanel(panel, 'instant')
  }

  return (
    <section
      className={`home-wings${pinned ? ' is-pinned' : ''}`}
      data-tone="dark"
      ref={sectionRef}
      aria-labelledby="home-wings-title"
      style={{ '--panels': roomSlides.length + 1 } as CSSProperties}
    >
      {pinned && (
        <div className="home-wings__snaps" ref={snapsRef} aria-hidden="true">
          {Array.from({ length: roomSlides.length + 1 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
      )}
      <div className="home-wings__viewport">
        <div className="home-wings__track" ref={trackRef} onFocus={bringIntoView}>
          <header className="home-wings__intro" data-panel="">
            <p className="emporium-label">The seven rooms</p>
            <h2 className="home-wings__title" id="home-wings-title">
              A house of rooms, each with its own weather.
            </h2>
            <p className="home-wings__lede">
              Each room keeps its own atmosphere. Walk the house from the south entrance to the north apse.
            </p>
            <span className="home-wings__hint" aria-hidden="true">
              Continue
            </span>
          </header>

          {roomSlides.map((room, index) => {
            const image = room.image
            return (
              <article
                className="home-wing"
                data-panel=""
                key={room.id}
                style={{ '--tint': room.tint, '--focus': room.focus } as CSSProperties}
                aria-labelledby={`home-wing-${room.id}`}
              >
                <span className="home-wing__numeral" aria-hidden="true">
                  {roomNumerals[index]}
                </span>
                <div
                  className="home-wing__window"
                  style={
                    room.collection
                      ? ({ viewTransitionName: `room-${room.collection}`, viewTransitionClass: 'room' } as CSSProperties)
                      : undefined
                  }
                >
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
                  <span className="home-wing__tint" aria-hidden="true" />
                </div>
                <div className="home-wing__copy">
                  <p className="emporium-label">
                    <span aria-hidden="true">{roomNumerals[index]} · </span>
                    {room.wing}
                  </p>
                  <h3 className="home-wing__name" id={`home-wing-${room.id}`}>
                    {room.name}
                  </h3>
                  <p className="home-wing__text">{room.text}</p>
                  {room.collection && (
                    <Link className="home-wing__link" to={paths.collection(room.collection)} viewTransition>
                      Browse the collection<span className="visually-hidden"> for {room.name}</span> <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <nav className="home-wings__rail" aria-label="Rooms">
          <ol className="home-wings__rail-marks">
            {roomSlides.map((room, index) => (
              <li key={room.id}>
                <button
                  type="button"
                  className="home-wings__rail-mark"
                  aria-label={room.name}
                  onClick={() => goToRoom(index)}
                >
                  {roomNumerals[index]}
                </button>
              </li>
            ))}
          </ol>
          <span className="home-wings__rail-line" aria-hidden="true" />
        </nav>
      </div>
    </section>
  )
}

export default WingsGallery
