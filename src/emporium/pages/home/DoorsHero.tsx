import { useCallback, useRef } from 'react'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import Monogram from '../../components/Monogram.tsx'
import { revealDelay, useCinematic, useMediaQuery, useScrollProgress } from '../../lib/motion.ts'
import Arrival from './Arrival.tsx'
import DoorLeaf from './DoorLeaf.tsx'
import { hall } from './homeContent.ts'

const FOOTSTEPS = 6
const ZOOM_END = 0.55

function DoorsHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const plaqueRef = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const cinematic = useCinematic()
  const narrow = useMediaQuery('(max-width: 56.2499em)')
  const dolly = narrow && !reducedMotion
  const walk = useCallback((progress: number) => {
    const stage = stageRef.current
    if (!stage) return
    const phase = progress * FOOTSTEPS * Math.PI
    const stride = Math.min(1, progress * 8) * (1 - progress * 0.7)
    stage.style.setProperty('--bob', `${(-Math.abs(Math.sin(phase)) * 7 * stride).toFixed(2)}px`)
    stage.style.setProperty('--sway', `${(Math.sin(phase) * 3 * stride).toFixed(2)}px`)
    stage.style.setProperty('--roll', `${(Math.sin(phase) * 0.4 * stride).toFixed(3)}deg`)
  }, [])
  const walkIn = useCallback((progress: number) => walk(Math.min(1, progress / ZOOM_END)), [walk])

  useScrollProgress(sectionRef, cinematic, 'pinned', walkIn)
  useScrollProgress(sectionRef, dolly, 'lead', walk, plaqueRef)

  const classes = [
    'home-doors',
    reducedMotion ? 'is-open' : 'is-armed',
    cinematic ? 'is-pinned' : '',
    dolly ? 'is-dolly' : '',
  ]

  return (
    <section className={classes.join(' ')} ref={sectionRef} aria-labelledby="home-doors-title">
      <div className="home-doors__stage" ref={stageRef}>
        <div className="home-doors__plaque home-doors__plaque--left" style={revealDelay(1.6)} ref={plaqueRef}>
          <p className="emporium-label">The house of EMPORIUM</p>
          <p className="home-doors__plaque-text">
            Keepers of the register since before the count began. Objects of consequence, examined, recorded and held
            in trust.
          </p>
        </div>

        <div className="home-doors__portal">
          <h1 className="home-doors__lintel" id="home-doors-title">
            <span>Extraordinary Objects</span>
            <span className="home-doors__lintel-mark" aria-hidden="true" />
            <span>Unwritten Histories</span>
          </h1>

          <div className="home-doors__arch">
            <span className="home-doors__keystone" aria-hidden="true">
              <Monogram className="home-doors__keystone-mark" />
            </span>
            <div className="home-doors__opening">
              <div className="home-doors__recess">
                <img
                  className="home-doors__hall"
                  src={hall.src}
                  srcSet={hall.srcSet}
                  sizes="(min-width: 900px) 40vw, 80vw"
                  width={hall.width}
                  height={hall.height}
                  alt="Through the open doors, the grand hall: a marble floor, gilded columns and pedestals leading to a domed alcove."
                  fetchPriority="high"
                  decoding="async"
                />
                <img
                  className="home-doors__hall home-doors__hall--blur"
                  src={hall.src}
                  srcSet={hall.srcSet}
                  sizes="(min-width: 900px) 40vw, 80vw"
                  width={hall.width}
                  height={hall.height}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                />
                <div className="home-doors__leaves">
                  <DoorLeaf side="left" />
                  <DoorLeaf side="right" />
                </div>
              </div>
            </div>
          </div>
          <span className="home-doors__steps" aria-hidden="true" />
          <span className="home-doors__spill" aria-hidden="true" />
        </div>

        <div className="home-doors__plaque home-doors__plaque--right" style={revealDelay(1.8)}>
          <dl className="home-doors__hours">
            <div>
              <dt>Hours</dt>
              <dd>By appointment</dd>
            </div>
            <div>
              <dt>Admission</dt>
              <dd>By letter of introduction</dd>
            </div>
          </dl>
          <div className="emporium-actions">
            <a className="emporium-button" href="#threshold">
              Enter the house
            </a>
            <a className="emporium-button emporium-button--ghost" href="#private-viewings">
              Request a viewing
            </a>
          </div>
        </div>

        <a className="home-doors__cue" href="#threshold" aria-hidden="true" tabIndex={-1}>
          Scroll to enter
        </a>

        <span className="home-doors__flare" aria-hidden="true" />
        <span className="home-doors__anchor" id="threshold" />
        <Arrival pinned={cinematic} />
      </div>
    </section>
  )
}

export default DoorsHero
