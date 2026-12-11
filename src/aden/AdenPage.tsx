import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from 'react'
import ReflectionEffect from '../ReflectionEffect.tsx'
import AdenAtlas from './AdenAtlas.tsx'
import AdenPathBanner from './AdenPathBanner.tsx'
import AdenColophon from './AdenColophon.tsx'
import { revealDelay, useScrollReveal } from '../useScrollReveal.ts'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import './AdenPage.css'
import { metaFor } from '../routeMeta.ts'
import { profile } from '../content.ts'

const adenImage = (name: string) => ({
  src: `/aden/${name}.webp`,
  srcSet: `/aden/${name}-800.webp 800w, /aden/${name}.webp 1344w`,
})

const sites = [
  {
    number: '01',
    name: 'The Threshold',
    kind: 'Western gate · 1,180 m',
    image: adenImage('threshold'),
    sizes: '(max-width: 760px) 92vw, 55vw',
    className: 'aden-site--feature',
  },
  {
    number: '02',
    name: 'The Salt Quarter',
    kind: 'Harbour citadel · 2 days east',
    image: adenImage('salt-citadel'),
    sizes: '(max-width: 760px) 92vw, 38vw',
    className: '',
  },
  {
    number: '03',
    name: 'The Last Watch',
    kind: 'The high keep · 3,960 m',
    image: adenImage('last-watch'),
    sizes: '(max-width: 760px) 92vw, 38vw',
    className: '',
  },
]

const chronicles = [
  {
    number: '01',
    chapter: 'THE WESTERN REACH',
    title: 'The stones that point nowhere.',
    description:
      'Every stone faces a different horizon. The old guides called the circle a compass for a country that no longer exists.',
    detail: 'FIELD NOTE 03 · 6 MIN READ',
    image: adenImage('stone-circle'),
    caption: 'PLATE 03 / THE WESTERN REACH',
  },
  {
    number: '02',
    chapter: 'THE HIGH QUARTER',
    title: 'A light left burning.',
    description:
      'The road climbs through the cloud to a city no one claims. At dusk, its upper windows hold a color no sky has, and no one volunteers to put the lamps out.',
    detail: 'FIELD NOTE 11 · 4 MIN READ',
    image: adenImage('spire-citadel'),
    caption: 'PLATE 11 / THE HIGH QUARTER',
  },
  {
    number: '03',
    chapter: 'THE PILGRIM ROAD',
    title: 'The pilgrim’s last letter.',
    description:
      'Written in the shadow of the aqueduct, it survived the rain and the long walk out. The final line names a place the mapmakers have never agreed upon.',
    detail: 'FIELD NOTE 18 · 8 MIN READ',
    image: adenImage('pilgrim-aqueduct'),
    caption: 'PLATE 18 / THE PILGRIM ROAD',
  },
]

const watches = [
  {
    id: 'dusk',
    label: 'Dusk',
    time: '18:42',
    constellation: 'THE PILGRIM’S LANTERN',
    title: 'One light, facing west.',
    description:
      'The first star appears above the western gate. Travelers once followed it until the road fell away.',
    bearing: 'WEST · 261°',
  },
  {
    id: 'night',
    label: 'Deep night',
    time: '02:16',
    constellation: 'THE BROKEN CROWN',
    title: 'A crown with no king.',
    description:
      'Seven pale points hang above the old quarter. The eighth is said to return only for the homesick.',
    bearing: 'NORTH · 014°',
  },
  {
    id: 'dawn',
    label: 'Before dawn',
    time: '04:51',
    constellation: 'THE SLEEPING GIANT',
    title: 'The mountain turns.',
    description:
      'For a moment before morning, the stars settle into the outline of something too large to name.',
    bearing: 'EAST · 086°',
  },
] as const

const listeningSites = [
  {
    id: 'bell-stone',
    label: 'The Bell Stone',
    coordinates: '39° 21′ N / 12° 04′ E',
    signal: 'A faint metallic pulse beneath the rain.',
    detail:
      'The first stone answers only after dusk. Put your ear to the western face and wait for the ground to remember its name.',
    strength: '72%',
    position: { left: '22%', top: '35%' },
  },
  {
    id: 'ash-cairn',
    label: 'Ash Cairn',
    coordinates: '39° 18′ N / 12° 11′ E',
    signal: 'Warmth held in a cold arrangement of stone.',
    detail:
      'No fire has burned here for a century. Still, the centre stone keeps the temperature of a hand that has just left it.',
    strength: '91%',
    position: { left: '56%', top: '23%' },
  },
  {
    id: 'water-mark',
    label: 'The Water Mark',
    coordinates: '39° 12′ N / 12° 19′ E',
    signal: 'A low tone travelling upstream.',
    detail:
      'The river carries the sound away from the sea. Follow it inland until the reeds stop moving and the old road begins again.',
    strength: '48%',
    position: { left: '74%', top: '63%' },
  },
  {
    id: 'last-lantern',
    label: 'The Last Lantern',
    coordinates: '39° 07′ N / 12° 08′ E',
    signal: 'A point of light with no visible source.',
    detail:
      'It appears once every thirteen nights above the southern ridge. The maps call it a star. The shepherds do not.',
    strength: '64%',
    position: { left: '34%', top: '76%' },
  },
] as const

const OBSERVATION_ANIMATION_DURATION = 4000
const CLOCK_ANIMATION_STEPS = 28

function cubicBezierCoordinate(position: number, firstControl: number, secondControl: number) {
  const inverse = 1 - position
  return (
    3 * inverse ** 2 * position * firstControl +
    3 * inverse * position ** 2 * secondControl +
    position ** 3
  )
}

function getClockStepTime(progress: number) {
  let lower = 0
  let upper = 1

  for (let iteration = 0; iteration < 16; iteration += 1) {
    const midpoint = (lower + upper) / 2
    if (cubicBezierCoordinate(midpoint, 0, 1) < progress) {
      lower = midpoint
    } else {
      upper = midpoint
    }
  }

  return cubicBezierCoordinate((lower + upper) / 2, 0.42, 0.58)
}

function ObservatoryClock({ time }: { time: string }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [frame, setFrame] = useState({
    from: time,
    to: time,
    duration: 0,
    tick: 0,
    settling: false,
  })
  const previousTime = useRef(time)

  useEffect(() => {
    if (prefersReducedMotion) {
      previousTime.current = time
      const timeoutId = window.setTimeout(() => {
        setFrame((current) => ({
          from: time,
          to: time,
          duration: 0,
          tick: current.tick + 1,
          settling: true,
        }))
      }, 0)
      return () => window.clearTimeout(timeoutId)
    }

    if (previousTime.current === time) {
      return
    }

    previousTime.current = time

    const targetMinutes =
      Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
    const timeoutIds: number[] = []

    for (let step = 1; step <= CLOCK_ANIMATION_STEPS; step += 1) {
      const progress = step / CLOCK_ANIMATION_STEPS
      const settledAt = Math.round(
        getClockStepTime(progress) * OBSERVATION_ANIMATION_DURATION,
      )
      const startedAt =
        step === 1
          ? 0
          : Math.round(
              getClockStepTime((step - 1) / CLOCK_ANIMATION_STEPS) *
                OBSERVATION_ANIMATION_DURATION,
            )
      const rollDuration = settledAt - startedAt

      timeoutIds.push(
        window.setTimeout(() => {
          const nextTime =
            step === CLOCK_ANIMATION_STEPS
              ? time
              : (() => {
                  const range = Math.ceil(720 * (1 - progress))
                  const offset =
                    Math.floor(Math.random() * (range * 2 + 1)) - range
                  const randomMinutes = (targetMinutes + offset + 1440) % 1440
                  const hours = String(Math.floor(randomMinutes / 60)).padStart(
                    2,
                    '0',
                  )
                  const minutes = String(randomMinutes % 60).padStart(2, '0')
                  return `${hours}:${minutes}`
                })()

          setFrame((current) => ({
            from: current.to,
            to: nextTime,
            duration: rollDuration,
            tick: current.tick + 1,
            settling: step === CLOCK_ANIMATION_STEPS,
          }))
        }, startedAt),
      )
    }

    return () => timeoutIds.forEach(window.clearTimeout)
  }, [prefersReducedMotion, time])

  const fromTime = prefersReducedMotion ? time : frame.from
  const visibleTime = prefersReducedMotion ? time : frame.to
  const speed =
    frame.duration < 75 ? 'fast' : frame.duration < 180 ? 'medium' : 'slow'

  return (
    <span className="aden-horizon__counter">
      {Array.from(visibleTime, (character, index) => {
        if (character === ':') {
          return (
            <span className="aden-horizon__separator" key={index}>
              {character}
            </span>
          )
        }

        const previousCharacter = fromTime[index] ?? character
        const direction = (index < 2 ? index : index - 1) % 2 === 0
          ? 'up'
          : 'down'

        return (
          <span
            className="aden-horizon__digit"
            data-direction={direction}
            data-settling={frame.settling}
            data-speed={speed}
            key={`${index}-${frame.tick}`}
          >
            {previousCharacter === character ? (
              character
            ) : (
              <>
                <span
                  className="aden-horizon__digit-out"
                  style={{ animationDuration: `${frame.duration}ms` }}
                >
                  {previousCharacter}
                </span>
                <span
                  className="aden-horizon__digit-in"
                  style={{ animationDuration: `${frame.duration}ms` }}
                >
                  {character}
                </span>
              </>
            )}
          </span>
        )
      })}
    </span>
  )
}

const LOADER_HOLD_DURATION = 900
const LOADER_FADE_DURATION = 400

const HORIZON = { x: 150, y: 132, radius: 112 }
const NIGHT_START_MINUTES = 18 * 60
const NIGHT_LENGTH_MINUTES = 12 * 60

const horizonTicks = Array.from({ length: 13 }, (_, hour) => {
  const angle = Math.PI - (hour / 12) * Math.PI
  const major = hour % 6 === 0
  const outer = HORIZON.radius
  const inner = HORIZON.radius - (major ? 11 : 5)
  const point = (radius: number) => ({
    x: +(HORIZON.x + Math.cos(angle) * radius).toFixed(2),
    y: +(HORIZON.y - Math.sin(angle) * radius).toFixed(2),
  })
  return { hour, major, from: point(outer), to: point(inner) }
})

const horizonStars = [
  { x: 64, y: 40, r: 0.9 },
  { x: 102, y: 14, r: 0.7 },
  { x: 214, y: 24, r: 1 },
  { x: 246, y: 62, r: 0.7 },
  { x: 132, y: 58, r: 0.6 },
  { x: 182, y: 50, r: 0.8 },
]

function nightProgress(time: string) {
  const minutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
  return ((minutes - NIGHT_START_MINUTES + 1440) % 1440) / NIGHT_LENGTH_MINUTES
}

function ObservatoryHorizon({ time }: { time: string }) {
  const { x, y, radius } = HORIZON
  const starX = x - radius
  const turn = { '--aden-horizon-turn': `${nightProgress(time) * 180}deg` } as CSSProperties

  return (
    <div className="aden-horizon">
      <svg className="aden-horizon__chart" viewBox="0 0 300 150" aria-hidden="true">
        {horizonStars.map((star) => (
          <circle className="aden-horizon__fixed-star" cx={star.x} cy={star.y} r={star.r} key={`${star.x}-${star.y}`} />
        ))}
        <path
          className="aden-horizon__arc"
          d={`M ${x - radius} ${y} A ${radius} ${radius} 0 0 1 ${x + radius} ${y}`}
        />
        <path
          className="aden-horizon__arc aden-horizon__arc--inner"
          d={`M ${x - radius + 22} ${y} A ${radius - 22} ${radius - 22} 0 0 1 ${x + radius - 22} ${y}`}
        />
        {horizonTicks.map((tick) => (
          <line
            className={`aden-horizon__tick${tick.major ? ' aden-horizon__tick--major' : ''}`}
            x1={tick.from.x}
            y1={tick.from.y}
            x2={tick.to.x}
            y2={tick.to.y}
            key={tick.hour}
          />
        ))}
        <line className="aden-horizon__ground" x1="6" y1={y} x2="294" y2={y} />
        <text className="aden-horizon__numeral" x={x - radius} y={y + 13}>XVIII</text>
        <text className="aden-horizon__numeral" x={x} y={y - radius - 7}>XXIV</text>
        <text className="aden-horizon__numeral" x={x + radius} y={y + 13}>VI</text>
        <g className="aden-horizon__traveller" style={turn}>
          <line className="aden-horizon__sight" x1={x} y1={y} x2={starX + 10} y2={y} />
          <circle className="aden-horizon__halo" cx={starX} cy={y} r="9" />
          <path
            className="aden-horizon__star"
            d={`M ${starX} ${y - 7} L ${starX + 1.6} ${y - 1.6} L ${starX + 7} ${y} L ${starX + 1.6} ${y + 1.6} L ${starX} ${y + 7} L ${starX - 1.6} ${y + 1.6} L ${starX - 7} ${y} L ${starX - 1.6} ${y - 1.6} Z`}
          />
        </g>
        <circle className="aden-horizon__pivot" cx={x} cy={y} r="2" />
      </svg>
      <p className="aden-horizon__time" aria-hidden="true">
        <span className="aden-horizon__window">
          <ObservatoryClock time={time} />
        </span>
        <span className="aden-horizon__time-label">LOCAL MEAN TIME</span>
      </p>
    </div>
  )
}

function moveCard(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return

  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  if (!bounds.width || !bounds.height) return

  const x = Math.max(
    -1,
    Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2),
  )
  const y = Math.max(
    -1,
    Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2),
  )

  card.style.setProperty('--aden-image-x', `${x * 8}px`)
  card.style.setProperty('--aden-image-y', `${y * 8}px`)
  card.style.setProperty('--aden-copy-x', `${x * 5}px`)
  card.style.setProperty('--aden-copy-y', `${y * 5}px`)
}

function resetCard(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget
  card.style.setProperty('--aden-image-x', '0px')
  card.style.setProperty('--aden-image-y', '0px')
  card.style.setProperty('--aden-copy-x', '0px')
  card.style.setProperty('--aden-copy-y', '0px')
}

function AdenLoadingOverlay({ onDone }: { onDone: () => void }) {
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    let removeTimeout: number | undefined
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const holdDuration = prefersReducedMotion ? 0 : LOADER_HOLD_DURATION
    const fadeDuration = prefersReducedMotion ? 0 : LOADER_FADE_DURATION

    const fadeTimeout = window.setTimeout(() => {
      setIsLeaving(true)
      removeTimeout = window.setTimeout(onDone, fadeDuration)
    }, holdDuration)

    return () => {
      window.clearTimeout(fadeTimeout)
      if (removeTimeout !== undefined) window.clearTimeout(removeTimeout)
    }
  }, [onDone])

  return (
    <div
      className={`aden-loader${isLeaving ? ' aden-loader--leaving' : ''}`}
      role="status"
      aria-hidden={isLeaving}
    >
      <span className="aden-loader__announcement">Loading the Aden atlas</span>
      <div className="aden-loader__mark" aria-hidden="true">
        <span className="aden-loader__ripple" />
        <span className="aden-loader__ripple aden-loader__ripple--second" />
        <span className="aden-loader__ripple aden-loader__ripple--third" />
        <svg
          className="aden-loader__glyph"
          viewBox="0 0 120 120"
          focusable="false"
        >
          <circle className="aden-loader__orbit" cx="60" cy="60" r="45" />
          <g className="aden-loader__rotation">
            <g className="aden-loader__branches">
              <g className="aden-loader__branch aden-loader__sequence--north">
                <path pathLength="1" d="M60 60 60 21" />
                <path pathLength="1" d="M60 21 47 10" />
                <path pathLength="1" d="M60 21 73 10" />
              </g>
              <g className="aden-loader__branch aden-loader__sequence--north-east">
                <path pathLength="1" d="M60 60 87 33" />
                <path pathLength="1" d="M87 33 103 33" />
                <path pathLength="1" d="M87 33 96 19" />
              </g>
              <g className="aden-loader__branch aden-loader__sequence--east">
                <path pathLength="1" d="M60 60 99 60" />
                <path pathLength="1" d="M99 60 109 48" />
                <path pathLength="1" d="M99 60 109 72" />
              </g>
              <g className="aden-loader__branch aden-loader__sequence--south-east">
                <path pathLength="1" d="M60 60 87 87" />
                <path pathLength="1" d="M87 87 103 87" />
                <path pathLength="1" d="M87 87 96 101" />
              </g>
              <g className="aden-loader__branch aden-loader__sequence--south">
                <path pathLength="1" d="M60 60 60 99" />
                <path pathLength="1" d="M60 99 47 110" />
                <path pathLength="1" d="M60 99 73 110" />
              </g>
              <g className="aden-loader__branch aden-loader__sequence--south-west">
                <path pathLength="1" d="M60 60 33 87" />
                <path pathLength="1" d="M33 87 17 87" />
                <path pathLength="1" d="M33 87 24 101" />
              </g>
              <g className="aden-loader__branch aden-loader__sequence--west">
                <path pathLength="1" d="M60 60 21 60" />
                <path pathLength="1" d="M21 60 11 48" />
                <path pathLength="1" d="M21 60 11 72" />
              </g>
              <g className="aden-loader__branch aden-loader__sequence--north-west">
                <path pathLength="1" d="M60 60 33 33" />
                <path pathLength="1" d="M33 33 17 33" />
                <path pathLength="1" d="M33 33 24 19" />
              </g>
            </g>
            <g className="aden-loader__nodes">
              <circle className="aden-loader__node aden-loader__node--core" cx="60" cy="60" r="2.6" />
              <g className="aden-loader__node-group aden-loader__sequence--north">
                <circle cx="60" cy="21" r="1.6" />
                <circle cx="47" cy="10" r="1.4" />
                <circle cx="73" cy="10" r="1.4" />
              </g>
              <g className="aden-loader__node-group aden-loader__sequence--north-east">
                <circle cx="87" cy="33" r="1.6" />
                <circle cx="103" cy="33" r="1.4" />
                <circle cx="96" cy="19" r="1.4" />
              </g>
              <g className="aden-loader__node-group aden-loader__sequence--east">
                <circle cx="99" cy="60" r="1.6" />
                <circle cx="109" cy="48" r="1.4" />
                <circle cx="109" cy="72" r="1.4" />
              </g>
              <g className="aden-loader__node-group aden-loader__sequence--south-east">
                <circle cx="87" cy="87" r="1.6" />
                <circle cx="103" cy="87" r="1.4" />
                <circle cx="96" cy="101" r="1.4" />
              </g>
              <g className="aden-loader__node-group aden-loader__sequence--south">
                <circle cx="60" cy="99" r="1.6" />
                <circle cx="47" cy="110" r="1.4" />
                <circle cx="73" cy="110" r="1.4" />
              </g>
              <g className="aden-loader__node-group aden-loader__sequence--south-west">
                <circle cx="33" cy="87" r="1.6" />
                <circle cx="17" cy="87" r="1.4" />
                <circle cx="24" cy="101" r="1.4" />
              </g>
              <g className="aden-loader__node-group aden-loader__sequence--west">
                <circle cx="21" cy="60" r="1.6" />
                <circle cx="11" cy="48" r="1.4" />
                <circle cx="11" cy="72" r="1.4" />
              </g>
              <g className="aden-loader__node-group aden-loader__sequence--north-west">
                <circle cx="33" cy="33" r="1.6" />
                <circle cx="17" cy="33" r="1.4" />
                <circle cx="24" cy="19" r="1.4" />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}

function useMobileScrollEffects(
  pageRef: RefObject<HTMLElement | null>,
  prefersReducedMotion: boolean,
) {
  useEffect(() => {
    if (prefersReducedMotion) return

    const mobileQuery = window.matchMedia('(hover: none) and (pointer: coarse)')
    if (!mobileQuery.matches) return

    const page = pageRef.current
    const hero = page?.querySelector<HTMLElement>('.aden-hero')
    const imagePlate = page?.querySelector<HTMLElement>('.aden-image-plate__figure')
    const siteCards = page
      ? Array.from(page.querySelectorAll<HTMLElement>('.aden-site'))
      : []
    if (!hero || !imagePlate || !siteCards.length) return

    let frameId = 0
    const clamp = (value: number) => Math.max(0, Math.min(1, value))
    const signedClamp = (value: number) => Math.max(-1, Math.min(1, value))

    const updateEffects = () => {
      frameId = 0
      const viewportHeight = window.innerHeight || 1
      const heroBounds = hero.getBoundingClientRect()
      const heroProgress = clamp(-heroBounds.top / Math.max(heroBounds.height, 1))
      const heroVisibility = clamp(
        1 -
          Math.abs(
            heroBounds.top + heroBounds.height / 2 - viewportHeight / 2,
          ) /
            (viewportHeight * 0.85),
      )
      const heroDrift = heroProgress - 0.5

      hero.style.setProperty(
        '--aden-light-opacity',
        `${0.2 + heroVisibility * 0.42}`,
      )
      hero.style.setProperty('--aden-light-x', `${34 + heroProgress * 38}%`)
      hero.style.setProperty('--aden-light-y', `${34 + heroProgress * 22}%`)
      hero.style.setProperty('--aden-distant-x', `${heroDrift * -14}px`)
      hero.style.setProperty('--aden-distant-y', `${heroDrift * -22}px`)
      hero.style.setProperty('--aden-mid-x', `${heroDrift * -24}px`)
      hero.style.setProperty('--aden-mid-y', `${heroDrift * -34}px`)
      hero.style.setProperty('--aden-near-x', `${heroDrift * -34}px`)
      hero.style.setProperty('--aden-near-y', `${heroDrift * -46}px`)

      const plateBounds = imagePlate.getBoundingClientRect()
      const plateProgress = clamp(
        (viewportHeight - plateBounds.top) /
          (viewportHeight + Math.max(plateBounds.height, 1)),
      )
      const plateDrift = (plateProgress - 0.5) * 3
      const frame = imagePlate.querySelector<HTMLElement>('.aden-image-plate__frame')
      const frameBounds = frame?.getBoundingClientRect()
      const shineX = Math.max(0, Math.min(100, 50 + plateDrift * 100))
      const shineY = Math.max(0, Math.min(100, 50 - plateDrift * 72))

      imagePlate.style.setProperty(
        '--aden-plate-tilt-x',
        `${plateDrift * -10}deg`,
      )
      imagePlate.style.setProperty(
        '--aden-plate-tilt-y',
        `${plateDrift * 12}deg`,
      )
      imagePlate.style.setProperty(
        '--aden-plate-shine-angle',
        `${115 + plateDrift * 70}deg`,
      )
      imagePlate.style.setProperty('--aden-plate-shine-x', `${shineX}%`)
      imagePlate.style.setProperty('--aden-plate-shine-y', `${shineY}%`)
      imagePlate.style.setProperty(
        '--reflection-opacity',
        `${0.58 + plateProgress * 0.2}`,
      )
      imagePlate.style.setProperty(
        '--aden-plate-shine-opacity',
        `${(frameBounds ? 0.42 : 0) + plateProgress * 0.4}`,
      )

      siteCards.forEach((card) => {
        const cardBounds = card.getBoundingClientRect()
        const cardCenter = cardBounds.top + cardBounds.height / 2
        const cardFocus = clamp(
          1 - Math.abs(cardCenter - viewportHeight / 2) / (viewportHeight * 0.62),
        )
        const cardDrift = signedClamp(
          (cardCenter - viewportHeight / 2) / (viewportHeight * 0.62),
        )

        card.style.setProperty('--aden-image-x', `${cardDrift * -18}px`)
        card.style.setProperty('--aden-image-y', `${cardDrift * -18}px`)
        card.style.setProperty('--aden-copy-x', `${cardDrift * -11}px`)
        card.style.setProperty('--aden-copy-y', `${cardDrift * -11}px`)
        card.classList.toggle('is-scroll-active', cardFocus > 0.35)
      })
    }

    const requestUpdate = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(updateEffects)
    }

    const resetEffects = () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      for (const property of [
        '--aden-light-opacity',
        '--aden-light-x',
        '--aden-light-y',
        '--aden-distant-x',
        '--aden-distant-y',
        '--aden-mid-x',
        '--aden-mid-y',
        '--aden-near-x',
        '--aden-near-y',
        '--aden-plate-tilt-x',
        '--aden-plate-tilt-y',
        '--aden-plate-shine-angle',
        '--aden-plate-shine-x',
        '--aden-plate-shine-y',
        '--aden-plate-shine-opacity',
        '--reflection-opacity',
      ]) {
        hero.style.removeProperty(property)
        imagePlate.style.removeProperty(property)
      }
      siteCards.forEach((card) => {
        card.classList.remove('is-scroll-active')
        for (const property of [
          '--aden-image-x',
          '--aden-image-y',
          '--aden-copy-x',
          '--aden-copy-y',
        ]) {
          card.style.removeProperty(property)
        }
      })
    }

    updateEffects()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate, { passive: true })

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      resetEffects()
    }
  }, [pageRef, prefersReducedMotion])
}

function AdenPage() {
  const [selectedWatch, setSelectedWatch] = useState(0)
  const [selectedListeningSite, setSelectedListeningSite] = useState(0)
  const [listeningReadoutSite, setListeningReadoutSite] = useState(0)
  const [isListeningReadoutVisible, setIsListeningReadoutVisible] = useState(true)
  const [dialRotation, setDialRotation] = useState(0)
  const [isLoaderVisible, setIsLoaderVisible] = useState(true)
  const hideLoader = useCallback(() => setIsLoaderVisible(false), [])
  const prefersReducedMotion = usePrefersReducedMotion()
  const pageRef = useRef<HTMLDivElement>(null)
  const listeningReadoutTimer = useRef<number | null>(null)
  const watch = watches[selectedWatch]

  useScrollReveal(pageRef)
  useMobileScrollEffects(pageRef, prefersReducedMotion)

  useEffect(() => {
    document.title = metaFor('/aden').title
  }, [])

  useEffect(() => {
    return () => {
      if (listeningReadoutTimer.current !== null) {
        window.clearTimeout(listeningReadoutTimer.current)
      }
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const frameId = window.requestAnimationFrame(() => {
      setDialRotation((rotation) => rotation + 12)
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [prefersReducedMotion])

  function selectWatch(index: number) {
    if (index === selectedWatch) return

    setSelectedWatch(index)
    if (!prefersReducedMotion) {
      setDialRotation((rotation) => rotation + 12)
    }
  }

  function selectListeningSite(index: number) {
    if (index === selectedListeningSite) return

    setSelectedListeningSite(index)

    if (prefersReducedMotion) {
      setListeningReadoutSite(index)
      setIsListeningReadoutVisible(true)
      return
    }

    setIsListeningReadoutVisible(false)
    if (listeningReadoutTimer.current !== null) {
      window.clearTimeout(listeningReadoutTimer.current)
    }

    listeningReadoutTimer.current = window.setTimeout(() => {
      setListeningReadoutSite(index)
      setIsListeningReadoutVisible(true)
      listeningReadoutTimer.current = null
    }, 300)
  }

  function moveHero(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return

    const hero = event.currentTarget
    const bounds = hero.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const x = Math.max(
      -1,
      Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2),
    )
    const y = Math.max(
      -1,
      Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2),
    )

    hero.style.setProperty(
      '--aden-light-x',
      `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
    )
    hero.style.setProperty(
      '--aden-light-y',
      `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
    )
    hero.style.setProperty('--aden-light-opacity', '1')
    hero.style.setProperty('--aden-distant-x', `${-x * 8}px`)
    hero.style.setProperty('--aden-distant-y', `${-y * 5}px`)
    hero.style.setProperty('--aden-mid-x', `${-x * 14}px`)
    hero.style.setProperty('--aden-mid-y', `${-y * 9}px`)
    hero.style.setProperty('--aden-near-x', `${-x * 20}px`)
    hero.style.setProperty('--aden-near-y', `${-y * 13}px`)
  }

  function resetHero(event: PointerEvent<HTMLElement>) {
    const hero = event.currentTarget
    hero.style.setProperty('--aden-light-opacity', '0')
    for (const property of [
      '--aden-light-x',
      '--aden-light-y',
      '--aden-distant-x',
      '--aden-distant-y',
      '--aden-mid-x',
      '--aden-mid-y',
      '--aden-near-x',
      '--aden-near-y',
    ]) {
      hero.style.removeProperty(property)
    }
  }

  function moveImagePlate(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return

    const plate = event.currentTarget
    const bounds = plate.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const frame = plate.querySelector('.aden-image-plate__frame')
    const frameBounds = frame?.getBoundingClientRect()
    if (!frameBounds?.width || !frameBounds.height) return

    const horizontalPosition = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const verticalPosition = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
    const shineHorizontalPosition = Math.max(
      -1,
      Math.min(1, ((event.clientX - frameBounds.left) / frameBounds.width) * 2 - 1),
    )
    const shineVerticalPosition = Math.max(
      -1,
      Math.min(1, ((event.clientY - frameBounds.top) / frameBounds.height) * 2 - 1),
    )
    const pointerAngle =
      (Math.atan2(shineHorizontalPosition, -shineVerticalPosition) * 180) /
      Math.PI
    const shineAngle = (pointerAngle + 360) % 360
    const shineOpacity =
      Math.min(
        1,
        Math.hypot(shineHorizontalPosition, shineVerticalPosition),
      ) * 0.85

    plate.style.setProperty(
      '--aden-plate-tilt-x',
      `${-verticalPosition * 6}deg`,
    )
    plate.style.setProperty(
      '--aden-plate-tilt-y',
      `${horizontalPosition * 6}deg`,
    )
    plate.style.setProperty('--aden-plate-shine-angle', `${shineAngle}deg`)
    plate.style.setProperty(
      '--aden-plate-shine-x',
      `${((1 + shineHorizontalPosition) / 2) * 100}%`,
    )
    plate.style.setProperty(
      '--aden-plate-shine-y',
      `${((1 + shineVerticalPosition) / 2) * 100}%`,
    )
    plate.style.setProperty('--aden-plate-shine-opacity', `${shineOpacity}`)
  }

  function resetImagePlate(event: PointerEvent<HTMLElement>) {
    for (const property of [
      '--aden-plate-tilt-x',
      '--aden-plate-tilt-y',
      '--aden-plate-shine-opacity',
    ]) {
      event.currentTarget.style.removeProperty(property)
    }
  }

  return (
    <div className="aden-page" ref={pageRef}>
      {isLoaderVisible && <AdenLoadingOverlay onDone={hideLoader} />}
      <main inert={isLoaderVisible}>
        <section
          className="aden-hero"
          id="aden-top"
          aria-labelledby="aden-title"
          onPointerMove={moveHero}
          onPointerLeave={resetHero}
        >
          <div className="aden-hero__landscape" aria-hidden="true">
            <div className="aden-hero__photo" />
            <div className="aden-hero__portal">
              <span className="aden-hero__portal-light" />
            </div>
            <div className="aden-hero__monolith aden-hero__monolith--left" />
            <div className="aden-hero__monolith aden-hero__monolith--right" />
            <div className="aden-hero__mist aden-hero__mist--low" />
            <div className="aden-hero__mist aden-hero__mist--high" />
            <span className="aden-hero__cursor-light" />
          </div>

          <header className="aden-header">
            <div className="aden-header__home">
              <a className="aden-brand" href="#aden-top">
                <span className="aden-brand__sigil" aria-hidden="true">A</span>
                <span>
                  <strong>ADEN</strong>
                  <small>ATLAS OF THE LOST</small>
                </span>
              </a>
              <a className="aden-header__back" href="/">
                <span aria-hidden="true">←</span>{' '}
                <span className="aden-header__back-label">Portfolio</span>
              </a>
            </div>
            <nav className="aden-nav" aria-label="Main navigation">
              <a href="#atlas">The atlas</a>
              <a href="#relics">Relics</a>
              <a href="#observatory">Observatory</a>
              <a href="#listening-field">Field map</a>
              <a href="#dispatch">Field notes</a>
            </nav>
            <a className="aden-header__link" href="#aden-epilogue">
              The epilogue <span aria-hidden="true">↗</span>
            </a>
          </header>

          <div className="aden-hero__copy">
            <p className="aden-eyebrow">
              <span aria-hidden="true" />
              A field guide to the forgotten
            </p>
            <h1 id="aden-title">
              Where the
              <br />
              <em>old world</em>
              <br />
              still listens.
            </h1>
            <p className="aden-hero__intro">
              Beyond the last marked road, stone remembers what history
              abandoned.
            </p>
            <a className="aden-button" href="#aden-image-plate">
              <span>Follow the silence</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="aden-hero__coordinates" aria-hidden="true">
            <span>39° 18&apos; N</span>
            <span>THE GREY MARCHES</span>
          </div>
          <div className="aden-hero__bottom">
            <span>AN UNFINISHED ATLAS</span>
            <span>THE AGE OF KINGS HAS PASSED</span>
            <a href="#aden-image-plate">
              Scroll to wander <span aria-hidden="true">↓</span>
            </a>
          </div>
          <span className="aden-hero__index" aria-hidden="true">I — VII</span>
        </section>

        <AdenPathBanner />

        <section
          className="aden-image-plate"
          id="aden-image-plate"
          aria-labelledby="aden-image-plate-title"
        >
          <div className="aden-image-plate__copy" data-reveal="mist">
            <p className="aden-eyebrow">FIELD STUDY / THE RIVER GATE</p>
            <h2 id="aden-image-plate-title">
              Two kings still <em>keeping the river.</em>
            </h2>
            <p>
              No one remembers their names. Boats still lower their sails to
              pass between them.
            </p>
          </div>
          <figure
            className="aden-image-plate__figure"
            data-reveal="mist"
            style={revealDelay(0.2)}
            onPointerMove={moveImagePlate}
            onPointerLeave={resetImagePlate}
          >
            <figcaption className="aden-image-plate__caption">
              <span>THE RIVER GATE</span>
              <span>BEFORE THE FOG LIFTS</span>
            </figcaption>
            <ReflectionEffect className="aden-image-plate__reflection">
              <div className="aden-image-plate__frame">
                <img
                  src="/aden/river-kings.webp"
                  srcSet="/aden/river-kings-800.webp 800w, /aden/river-kings.webp 1344w"
                  sizes="(max-width: 760px) 92vw, 55vw"
                  alt="Two colossal crowned stone kings seated either side of a misty river gorge, a single boat passing between them."
                  width={1344}
                  height={768}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ReflectionEffect>
          </figure>
        </section>

        <AdenAtlas />

        <section className="aden-relics" id="relics" aria-labelledby="aden-relics-title">
          <div className="aden-section-heading">
            <div data-reveal="mist">
              <p className="aden-eyebrow">02 / Places that remain</p>
              <h2 id="aden-relics-title">Relics of the <em>unremembered.</em></h2>
            </div>
            <p data-reveal="mist" style={revealDelay(0.2)}>
              Three traces from a country that no longer appears on any
              living map.
            </p>
          </div>

          <div className="aden-sites">
            {sites.map((site, index) => (
              <a
                className={`aden-site ${site.className}`}
                data-reveal="plate"
                style={revealDelay(index * 0.18)}
                href="#dispatch"
                key={site.number}
                onPointerMove={moveCard}
                onPointerLeave={resetCard}
              >
                <div className="aden-site__image">
                  <img
                    src={site.image.src}
                    srcSet={site.image.srcSet}
                    sizes={site.sizes}
                    alt=""
                    width={1344}
                    height={768}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="aden-site__veil" aria-hidden="true" />
                  <span className="aden-site__number">{site.number} / 03</span>
                  <span className="aden-site__mark" aria-hidden="true">✳</span>
                  <div className="aden-site__copy">
                    <p>{site.kind}</p>
                    <h3>{site.name}</h3>
                    <span className="aden-site__discover">
                      Open field note <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section
          className="aden-journal"
          id="chronicles"
          aria-labelledby="aden-journal-title"
        >
          <div className="aden-journal__header">
            <div data-reveal="mist">
              <p className="aden-eyebrow">03 / The written record</p>
              <h2 id="aden-journal-title">
                Fragments from
                <br />
                <em>a vanished age.</em>
              </h2>
            </div>
            <p data-reveal="mist" style={revealDelay(0.2)}>
              Field notes, half-kept histories, and the things that survived
              their authors.
            </p>
          </div>

          <div className="aden-journal__entries">
            {chronicles.map((entry, index) => (
              <article
                className="aden-journal__entry"
                data-reveal="line"
                key={entry.number}
              >
                <div className="aden-journal__copy" data-reveal="mist">
                  <span className="aden-journal__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <p className="aden-journal__chapter">
                    <span>{entry.number}</span>
                    {entry.chapter}
                  </p>
                  <h3>{entry.title}</h3>
                  <p className="aden-journal__description">
                    {entry.description}
                  </p>
                  <p className="aden-journal__detail">{entry.detail}</p>
                </div>
                <figure
                  className="aden-journal__figure"
                  data-reveal="plate"
                  style={revealDelay(0.15)}
                >
                  <img
                    src={entry.image.src}
                    srcSet={entry.image.srcSet}
                    sizes="(max-width: 760px) 92vw, 50vw"
                    alt=""
                    width={1344}
                    height={768}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="aden-journal__frame" aria-hidden="true" />
                  <figcaption>{entry.caption}</figcaption>
                </figure>
              </article>
            ))}
          </div>
        </section>

        <section
          className="aden-observatory"
          id="observatory"
          aria-labelledby="aden-observatory-title"
        >
          <div className="aden-observatory__intro" data-reveal="mist">
            <p className="aden-eyebrow">04 / The night watch</p>
            <h2 id="aden-observatory-title">
              A sky for
              <br />
              <em>the unreturned.</em>
            </h2>
            <p className="aden-observatory__description">
              The old paths were measured by starlight. Choose an hour and
              look for the mark the travelers left behind.
            </p>

            <div className="aden-observatory__reading">
              <div className="aden-observatory__timepiece" aria-hidden="true">
                <ObservatoryHorizon time={watch.time} />
              </div>
              <p className="sr-only" aria-live="polite" aria-atomic="true">
                Local mean time {watch.time}. {watch.constellation}. {watch.title}
              </p>
              <p className="aden-observatory__constellation">
                {watch.constellation}
              </p>
              <h3>{watch.title}</h3>
              <p className="aden-observatory__note">{watch.description}</p>
            </div>

            <div
              className="aden-observatory__controls"
              role="group"
              aria-label="Choose an hour to observe"
            >
              {watches.map((option, index) => (
                <button
                  type="button"
                  aria-pressed={selectedWatch === index}
                  key={option.id}
                  onClick={() => selectWatch(index)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="aden-observatory__bearing">
              <span>RECORDED BEARING</span>
              {watch.bearing}
            </p>
          </div>

          <div
            className="aden-observatory__instrument"
            data-reveal="mist"
            style={revealDelay(0.25)}
          >
            <div
              className={`aden-observatory__chart aden-observatory__chart--${watch.id}`}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 600 600"
                focusable="false"
                style={{ transform: `rotate(${dialRotation}deg)` }}
              >
                <circle className="aden-observatory__ring" cx="300" cy="300" r="258" />
                <circle className="aden-observatory__ring" cx="300" cy="300" r="214" />
                <circle className="aden-observatory__ring" cx="300" cy="300" r="138" />
                <circle className="aden-observatory__ring aden-observatory__ring--inner" cx="300" cy="300" r="58" />
                <g
                  className="aden-observatory__crosshair"
                  style={{ transform: `rotate(${-dialRotation * 2}deg)` }}
                >
                  <path d="M300 24v54m0 424v54M24 300h54m424 0h54" />
                </g>
                <g className="aden-observatory__constellation aden-observatory__constellation--dusk">
                  <path pathLength="1" d="M142 350 214 246l87 34 71-119 96 65" />
                  <circle cx="142" cy="350" r="4" />
                  <circle cx="214" cy="246" r="3" />
                  <circle cx="301" cy="280" r="5" />
                  <circle cx="372" cy="161" r="3" />
                  <circle cx="468" cy="226" r="4" />
                </g>
                <g className="aden-observatory__constellation aden-observatory__constellation--night">
                  <path pathLength="1" d="M155 204 232 314l84-72 93 118 63-124 34 72" />
                  <circle cx="155" cy="204" r="4" />
                  <circle cx="232" cy="314" r="3" />
                  <circle cx="316" cy="242" r="4" />
                  <circle cx="409" cy="360" r="5" />
                  <circle cx="472" cy="236" r="3" />
                  <circle cx="506" cy="308" r="4" />
                </g>
                <g className="aden-observatory__constellation aden-observatory__constellation--dawn">
                  <path pathLength="1" d="M112 286 202 174l58 159 88-78 93 118 65-121" />
                  <circle cx="112" cy="286" r="4" />
                  <circle cx="202" cy="174" r="3" />
                  <circle cx="260" cy="333" r="5" />
                  <circle cx="348" cy="255" r="3" />
                  <circle cx="441" cy="373" r="4" />
                  <circle cx="506" cy="252" r="3" />
                </g>
              </svg>
              <span className="aden-observatory__north">N · 39° 18′</span>
              <span className="aden-observatory__south">S · THE GREY MARCHES</span>
              <span className="aden-observatory__star" />
              <span className="aden-observatory__chart-label">
                {watch.constellation}
              </span>
            </div>
            <p className="aden-observatory__caption">
              SKY PLATE 07 <span>·</span> NO KNOWN NORTH
            </p>
          </div>
        </section>

        <section
          className="aden-listening-field"
          id="listening-field"
          aria-labelledby="aden-listening-field-title"
        >
          <div className="aden-listening-field__header" data-reveal="mist">
            <p className="aden-eyebrow">05 / The listening field</p>
            <h2 id="aden-listening-field-title">
              Stones that still
              <br />
              <em>answer back.</em>
            </h2>
            <p>
              The surveyors marked four places where the country speaks in
              frequencies too low for a clean recording.
            </p>
          </div>

          <div className="aden-listening-field__body">
            <div className="aden-listening-field__map" data-reveal="mist">
              <svg
                className="aden-listening-field__terrain"
                viewBox="0 0 720 480"
                aria-hidden="true"
              >
                <path d="M-30 118C70 42 122 95 194 74s102-74 174-32 84 54 164 22 127 14 218-38" />
                <path d="M-28 214c104-83 160 1 232-38 74-40 119-43 189 8 68 50 126 36 201-5 55-30 97-25 150-3" />
                <path d="M-20 354c91-52 151-48 218-14 80 40 122 11 193-37 74-49 140-53 218-9 49 28 80 23 137 2" />
                <path d="M118-18c46 84 34 134 77 191 49 64 43 113-7 183-36 50-38 82-14 144" />
                <path d="M454-18c-24 64-12 119 35 169 53 57 53 120 4 175-40 45-53 90-34 160" />
                <path className="aden-listening-field__river" d="M-12 410c86-68 146-89 216-77 82 14 94-31 133-103 40-74 94-83 153-55 71 33 115 24 245-89" />
                <path className="aden-listening-field__route" d="M70 432c90-28 120-89 180-101 70-15 115 22 169-45 44-54 101-64 203-47" />
                <circle cx="356" cy="240" r="92" />
                <circle cx="356" cy="240" r="148" />
                <circle cx="356" cy="240" r="204" />
              </svg>

              <span className="aden-listening-field__map-label aden-listening-field__map-label--north">
                NORTH IS A RUMOUR
              </span>
              <span className="aden-listening-field__map-label aden-listening-field__map-label--south">
                THE GREY MARCHES / SURVEY 07
              </span>

              {listeningSites.map((site, index) => (
                <button
                  type="button"
                  className={`aden-listening-field__marker${
                    index === selectedListeningSite ? ' is-active' : ''
                  }`}
                  style={site.position}
                  aria-label={`${String(index + 1).padStart(2, '0')}: ${site.label} field note`}
                  aria-pressed={index === selectedListeningSite}
                  key={site.id}
                  onClick={() => selectListeningSite(index)}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </button>
              ))}
            </div>

            <article
              className={`aden-listening-field__readout${
                isListeningReadoutVisible ? '' : ' is-changing'
              }`}
              aria-live="polite"
            >
              <div className="aden-listening-field__readout-meta">
                <span>FIELD NOTE {String(listeningReadoutSite + 1).padStart(2, '0')}</span>
                <span>LIVE / {listeningSites[listeningReadoutSite].strength}</span>
              </div>
              <p className="aden-listening-field__signal">
                {listeningSites[listeningReadoutSite].signal}
              </p>
              <h3>{listeningSites[listeningReadoutSite].label}</h3>
              <p>{listeningSites[listeningReadoutSite].detail}</p>
              <div className="aden-listening-field__coordinates">
                <span>RECORDED POSITION</span>
                <strong>{listeningSites[listeningReadoutSite].coordinates}</strong>
              </div>
              <div className="aden-listening-field__meter" aria-hidden="true">
                <span style={{ width: listeningSites[listeningReadoutSite].strength }} />
              </div>
            </article>
          </div>
        </section>

        <section className="aden-dispatch" id="dispatch" aria-labelledby="aden-dispatch-title">
          <div className="aden-dispatch__seal" aria-hidden="true" data-reveal="seal">
            <span>ADEN</span>
            <span>39° N</span>
          </div>
          <div data-reveal="mist" style={revealDelay(0.15)}>
            <p className="aden-eyebrow">06 / A note from the margins</p>
            <h2 id="aden-dispatch-title">
              Not every ruin
              <br />
              <em>wants to be found.</em>
            </h2>
          </div>
          <p className="aden-dispatch__text" data-reveal="mist" style={revealDelay(0.3)}>
            The wind carries no voices here. Only the patient feeling that
            someone stood in this very place, a long time ago, and looked
            toward the same pale horizon.
          </p>
          <a className="aden-dispatch__back" href="#aden-top">
            Return to the beginning <span aria-hidden="true">↑</span>
          </a>
        </section>

        <section
          className="aden-epilogue"
          id="aden-epilogue"
          aria-labelledby="aden-epilogue-title"
        >
          <div className="aden-epilogue__meta" data-reveal="mist">
            <p>07 / THE FINAL RECORD</p>
            <p>NO ROAD BEYOND THE RIVER</p>
          </div>
          <div className="aden-epilogue__statement">
            <h2 id="aden-epilogue-title" data-reveal="mist">
              When the last light
              <br />
              <em>went out.</em>
            </h2>
            <div data-reveal="mist" style={revealDelay(0.2)}>
              <p className="aden-epilogue__aside">A FRAGMENT FROM THE FINAL PAGE</p>
              <p className="aden-epilogue__intro">
                By morning, the causeway had vanished beneath the river. No
                footprints crossed the far bank.
              </p>
            </div>
          </div>

          <ol className="aden-epilogue__steps" data-reveal="line">
            <li data-reveal="mist" style={revealDelay(0.15)}>
              <span>01 / THE LAST WATCH</span>
              <h3>One lamp stayed lit.</h3>
              <p>It burned atop the western tower long after the streets below fell silent.</p>
            </li>
            <li data-reveal="mist" style={revealDelay(0.30)}>
              <span>02 / THE CROSSING</span>
              <h3>The river took the road.</h3>
              <p>By dawn, water covered the causeway, though the rain had stopped at midnight.</p>
            </li>
            <li data-reveal="mist" style={revealDelay(0.45)}>
              <span>03 / THE BLANK PAGE</span>
              <h3>No name survived.</h3>
              <p>Every map kept the river. None could place the city beyond it.</p>
            </li>
          </ol>

          <div className="aden-epilogue__footer" data-reveal="line">
            <p>THE LAST ENTRY <span>NO NAME REMAINED.</span></p>
            <a href="#aden-top">
              Return to the first mark
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </section>

        <AdenColophon />
      </main>

      <footer className="aden-footer" inert={isLoaderVisible}>
        <a className="aden-brand" href="#aden-top">
          <span className="aden-brand__sigil" aria-hidden="true">A</span>
          <span>
            <strong>ADEN</strong>
            <small>THE WORLD REMAINS</small>
          </span>
        </a>
        <p>AN ATLAS OF PLACES THAT TIME LEFT BEHIND</p>
        <div className="aden-footer__credit">
          <p>A concept by {profile.name}</p>
          <ul>
            <li>
              <a href="/"><span aria-hidden="true">←</span> Portfolio</a>
            </li>
            <li>
              <a href={profile.cv} download>Download CV</a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}

export default AdenPage
