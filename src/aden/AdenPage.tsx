import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import ReflectionEffect from '../ReflectionEffect.tsx'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import './AdenPage.css'

const sites = [
  {
    number: '01',
    name: 'The Threshold',
    kind: 'Western gate · 4,820 m',
    image: '/79205be8ba49743317eb3792b3d13151.jpg',
    className: 'aden-site--feature',
  },
  {
    number: '02',
    name: 'The Quiet Between',
    kind: 'Pilgrim road · 2 days east',
    image: '/5086209e02495d21b7faf503df95b99b.jpg',
    className: '',
  },
  {
    number: '03',
    name: 'The Last Watch',
    kind: 'The high ruin · 6,104 m',
    image: '/images.jpeg',
    className: '',
  },
]

const chronicles = [
  {
    number: '01',
    chapter: 'THE WESTERN REACH',
    title: 'The stones that point nowhere.',
    description:
      'Every pillar faces a different horizon. The old guides called it a compass for a country that no longer exists.',
    detail: 'FIELD NOTE 03 · 6 MIN READ',
    image: '/inca-mayan-design-sculpted-stones_23-2151628411.avif',
    caption: 'PLATE 03 / THE WESTERN REACH',
  },
  {
    number: '02',
    chapter: 'THE HIGH QUARTER',
    title: 'A light left burning.',
    description:
      'At dusk, the upper windows hold a color no sky has. No one remembers who lit the lamps. No one volunteers to put them out.',
    detail: 'FIELD NOTE 11 · 4 MIN READ',
    image: '/694c36745f660.jpeg',
    caption: 'PLATE 11 / THE HIGH QUARTER',
  },
  {
    number: '03',
    chapter: 'THE PILGRIM ROAD',
    title: 'The pilgrim’s last letter.',
    description:
      'Its paper survived the rain, the snow and the long walk out. The final line names a place the mapmakers have never agreed upon.',
    detail: 'FIELD NOTE 18 · 8 MIN READ',
    image: '/f136d24b153cdbb68ccd78983ec4d5f3.jpg',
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

const PATH_BANNER_STARS = [
  [0, 30],
  [160, 30],
  [310, 30],
  [460, 30],
  [610, 30],
  [760, 30],
  [910, 30],
  [1060, 30],
  [1210, 30],
  [1440, 30],
  [240, 12],
  [380, 12],
  [250, 48],
  [400, 48],
  [560, 48],
  [690, 12],
  [830, 12],
  [840, 48],
  [1000, 48],
  [1130, 12],
  [1300, 12],
  [1140, 48],
  [1290, 48],
] as const

/** Stagger for elements revealed on scroll (see the data-reveal effect). */
function revealDelay(seconds: number) {
  return { '--aden-reveal-delay': `${seconds}s` } as CSSProperties
}

const OBSERVATION_ANIMATION_DURATION = 4000
const CLOCK_ANIMATION_STEPS = 28
const LOADER_MINIMUM_DURATION = 3000
const LOADER_FADE_DURATION = 650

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
    <p className="aden-observatory__time" aria-hidden="true">
      <span className="aden-observatory__time-value">
        {Array.from(visibleTime, (character, index) => {
          if (character === ':') {
            return (
              <span className="aden-observatory__time-separator" key={index}>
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
              className="aden-observatory__time-digit"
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
                    className="aden-observatory__time-digit-out"
                    style={{ animationDuration: `${frame.duration}ms` }}
                  >
                    {previousCharacter}
                  </span>
                  <span
                    className="aden-observatory__time-digit-in"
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
      <span className="aden-observatory__time-label">LOCAL MEAN TIME</span>
    </p>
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

function AdenLoadingOverlay() {
  const [isVisible, setIsVisible] = useState(true)
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    const startedAt = window.performance.now()
    let fadeTimeout: number | undefined
    let removeTimeout: number | undefined

    const finishLoading = () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      const minimumDuration = prefersReducedMotion ? 0 : LOADER_MINIMUM_DURATION
      const fadeDuration = prefersReducedMotion ? 0 : LOADER_FADE_DURATION
      const remainingDuration = Math.max(
        0,
        minimumDuration - (window.performance.now() - startedAt),
      )

      fadeTimeout = window.setTimeout(() => {
        setIsLeaving(true)
        removeTimeout = window.setTimeout(
          () => setIsVisible(false),
          fadeDuration,
        )
      }, remainingDuration)
    }

    if (document.readyState === 'complete') {
      finishLoading()
    } else {
      window.addEventListener('load', finishLoading, { once: true })
    }

    return () => {
      window.removeEventListener('load', finishLoading)
      if (fadeTimeout !== undefined) window.clearTimeout(fadeTimeout)
      if (removeTimeout !== undefined) window.clearTimeout(removeTimeout)
    }
  }, [])

  if (!isVisible) return null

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

function AdenPage() {
  const [selectedWatch, setSelectedWatch] = useState(0)
  const [dialRotation, setDialRotation] = useState(0)
  const prefersReducedMotion = usePrefersReducedMotion()
  const atlasRef = useRef<HTMLElement>(null)
  const watch = watches[selectedWatch]

  useEffect(() => {
    document.title = 'Aden — Atlas of a Forgotten World'
  }, [])

  useEffect(() => {
    const page = document.querySelector<HTMLElement>('.aden-page')
    if (!page || prefersReducedMotion) return

    // Elements start hidden only once this class is present, so without JS or
    // with reduced motion everything simply renders in place.
    page.classList.add('is-reveal-armed')

    // IntersectionObserver honours an element's own clip-path, and plates start
    // fully clipped, so they would never register as visible. Watch their
    // (unclipped) parent instead and reveal the plate when it enters.
    const revealTargets = new Map<Element, Element[]>()
    page.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      const watched = element.dataset.reveal === 'plate' && element.parentElement
        ? element.parentElement
        : element
      revealTargets.set(watched, [...(revealTargets.get(watched) ?? []), element])
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          revealTargets.get(entry.target)?.forEach((element) => {
            element.classList.add('is-revealed')
          })
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    revealTargets.forEach((_, watched) => observer.observe(watched))

    return () => {
      observer.disconnect()
      page.classList.remove('is-reveal-armed')
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    const atlas = atlasRef.current
    if (!atlas || prefersReducedMotion) return

    // Reveal the copy once, and tie the rule's marker to scroll position.
    atlas.classList.add('is-armed')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        atlas.classList.add('is-revealed')
        observer.disconnect()
      },
      { threshold: 0.3 },
    )
    observer.observe(atlas)

    let frameId = 0
    function updateProgress() {
      frameId = 0
      const rect = atlas!.getBoundingClientRect()
      const viewport = window.innerHeight
      const raw = (viewport - rect.top) / (viewport + rect.height)
      const progress = Math.max(0, Math.min(1, (raw - 0.2) / 0.55))
      atlas!.style.setProperty('--aden-atlas-progress', progress.toFixed(4))
    }
    function requestUpdate() {
      if (!frameId) frameId = window.requestAnimationFrame(updateProgress)
    }

    // Scroll speed stirs the heading like water over the causeway: an SVG
    // displacement filter whose strength follows scroll speed and settles
    // once scrolling stops. The filter is only attached while it's moving.
    const heading = atlas.querySelector<HTMLElement>('h2')
    const noise = atlas.querySelector<SVGFETurbulenceElement>('.aden-atlas__ripple-noise')
    const displacement = atlas.querySelector<SVGFEDisplacementMapElement>(
      '.aden-atlas__ripple-map',
    )
    let ripple = 0
    let rippleFrame = 0
    let lastScrollY = window.scrollY
    let lastScrollTime = performance.now()

    function resetRipple() {
      displacement?.setAttribute('scale', '0')
      if (heading) heading.style.filter = ''
    }

    function tickRipple(now: number) {
      ripple *= 0.95
      if (ripple < 0.02 || !heading || !noise || !displacement) {
        ripple = 0
        rippleFrame = 0
        resetRipple()
        return
      }

      const drift = now / 1000
      heading.style.filter = 'url(#aden-atlas-ripple)'
      noise.setAttribute(
        'baseFrequency',
        `${0.004 + Math.sin(drift * 0.8) * 0.0015} ${0.05 + Math.sin(drift * 1.3) * 0.012}`,
      )
      displacement.setAttribute('scale', (ripple * 26).toFixed(2))
      rippleFrame = window.requestAnimationFrame(tickRipple)
    }

    function handleScroll() {
      requestUpdate()
      const now = performance.now()
      const distance = Math.abs(window.scrollY - lastScrollY)
      const elapsed = Math.max(16, now - lastScrollTime)
      lastScrollY = window.scrollY
      lastScrollTime = now
      // sqrt lifts normal scroll speeds into a clearly visible range.
      ripple = Math.max(ripple, Math.min(1, Math.sqrt(distance / elapsed / 1.2)))
      if (!rippleFrame && ripple > 0.02) {
        rippleFrame = window.requestAnimationFrame(tickRipple)
      }
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frameId)
      window.cancelAnimationFrame(rippleFrame)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', requestUpdate)
      resetRipple()
      atlas.classList.remove('is-armed', 'is-revealed')
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion) return

    const banner = document.querySelector<HTMLElement>('.aden-path-banner')
    const track = document.querySelector<HTMLElement>('.aden-path-banner__track')
    if (!banner || !track) return

    // The route is one 1440px tile repeated end to end. A traveller moves along
    // it at the same speed the tiles scroll, so it holds a fixed spot on screen
    // while drawn lines trail behind it and scroll out of view on the left.
    // Timing is driven purely by x, so lines meeting at a dot arrive together.
    const tileWidth = 1440
    const scrollSpeed = tileWidth / 32000 // px per ms
    const travellerPosition = 0.72 // fraction of banner width
    const tiles = Array.from(
      track.querySelectorAll<SVGSVGElement>('.aden-path-banner__network'),
    ).map((network) => ({
      paths: Array.from(
        network.querySelectorAll<SVGPathElement>('.aden-path-banner__route path'),
      ).map((element) => {
        const coords = (element.getAttribute('d') ?? '').match(/-?\d+(\.\d+)?/g)?.map(Number) ?? []
        return { element, startX: coords[0] ?? 0, endX: coords[coords.length - 2] ?? 0 }
      }),
      stars: Array.from(
        network.querySelectorAll<SVGGElement>('.aden-path-banner__star'),
      ).map((element, index) => ({
        halo: element.querySelector<SVGCircleElement>('.aden-path-banner__star-halo')!,
        core: element.querySelector<SVGCircleElement>('.aden-path-banner__star-core')!,
        x: PATH_BANNER_STARS[index][0],
        // Stable per-star phase so lit stars twinkle out of step with each other.
        phase: PATH_BANNER_STARS[index][0] * 0.037 + PATH_BANNER_STARS[index][1] * 0.61,
      })),
    }))

    let bannerWidth = banner.clientWidth
    const resizeObserver = new ResizeObserver(() => {
      bannerWidth = banner.clientWidth
    })
    resizeObserver.observe(banner)

    const smoothstep = (value: number) => {
      const t = Math.max(0, Math.min(1, value))
      return t * t * (3 - 2 * t)
    }

    let frameId = 0
    const startedAt = performance.now()

    function animatePathBanner(now: number) {
      const scrolled = (now - startedAt) * scrollSpeed
      const tileOffset = scrolled % tileWidth
      const travellerX = tileOffset + bannerWidth * travellerPosition

      track!.style.transform = `translate3d(${-tileOffset}px, 0, 0)`

      const seconds = (now - startedAt) / 1000

      tiles.forEach(({ paths, stars }, tileIndex) => {
        const headX = travellerX - tileIndex * tileWidth

        paths.forEach(({ element: path, startX, endX }) => {
          const progress = Math.max(0, Math.min(1, (headX - startX) / (endX - startX)))

          path.style.strokeDashoffset = `${100 - progress * 100}`
          const settle = smoothstep((headX - endX) / 160)
          path.style.opacity = progress > 0 ? `${0.95 - settle * 0.67}` : '0'
        })

        stars.forEach(({ halo, core, x, phase }) => {
          // Distance the traveller has passed this star (negative = still ahead).
          const sinceArrival = headX - x
          const lit = smoothstep((sinceArrival + 30) / 60)
          const shine = sinceArrival < 20
            ? smoothstep((sinceArrival + 30) / 50)
            : 1 - smoothstep((sinceArrival - 20) / 140)
          const twinkle = lit * Math.sin(seconds * 0.9 + phase)

          core.style.opacity = `${0.3 + lit * 0.6 + twinkle * 0.06}`
          halo.style.opacity = `${lit * 0.35 + shine * 0.45 + twinkle * 0.05}`
          halo.style.transform = `scale(${0.8 + shine * 0.35})`
        })
      })

      frameId = window.requestAnimationFrame(animatePathBanner)
    }

    frameId = window.requestAnimationFrame(animatePathBanner)
    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
    }
  }, [prefersReducedMotion])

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
    const shineAngle = (pointerAngle + 540) % 360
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
      `${((1 - shineHorizontalPosition) / 2) * 100}%`,
    )
    plate.style.setProperty(
      '--aden-plate-shine-y',
      `${((1 - shineVerticalPosition) / 2) * 100}%`,
    )
    plate.style.setProperty('--aden-plate-shine-opacity', `${shineOpacity}`)
  }

  function resetImagePlate(event: PointerEvent<HTMLElement>) {
    for (const property of [
      '--aden-plate-tilt-x',
      '--aden-plate-tilt-y',
      '--aden-plate-shine-angle',
      '--aden-plate-shine-x',
      '--aden-plate-shine-y',
      '--aden-plate-shine-opacity',
    ]) {
      event.currentTarget.style.removeProperty(property)
    }
  }

  return (
    <div className="aden-page">
      <AdenLoadingOverlay />
      <main>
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
            <a className="aden-brand" href="#aden-top" aria-label="Aden, home">
              <span className="aden-brand__sigil" aria-hidden="true">A</span>
              <span>
                <strong>ADEN</strong>
                <small>ATLAS OF THE LOST</small>
              </span>
            </a>
            <nav className="aden-nav" aria-label="Main navigation">
              <a href="#atlas">The atlas</a>
              <a href="#relics">Relics</a>
              <a href="#chronicles">Chronicles</a>
              <a href="#observatory">Observatory</a>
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

        <div className="aden-path-banner" aria-hidden="true">
          <div className="aden-path-banner__track">
            {[0, 1, 2].map((copy) => (
              <svg
                key={copy}
                className="aden-path-banner__network"
                viewBox="0 0 1440 60"
                focusable="false"
              >
                <g className="aden-path-banner__route">
                  <g className="aden-path-banner__route-main">
                    <path pathLength="100" d="M0 30 160 30" />
                    <path pathLength="100" d="M160 30 310 30" />
                    <path pathLength="100" d="M310 30 460 30" />
                    <path pathLength="100" d="M460 30 610 30" />
                    <path pathLength="100" d="M610 30 760 30" />
                    <path pathLength="100" d="M760 30 910 30" />
                    <path pathLength="100" d="M910 30 1060 30" />
                    <path pathLength="100" d="M1060 30 1210 30" />
                    <path pathLength="100" d="M1210 30 1440 30" />
                  </g>
                  <g className="aden-path-banner__route-branches">
                    <path pathLength="100" d="M160 30 240 12" />
                    <path pathLength="100" d="M240 12 380 12" />
                    <path pathLength="100" d="M380 12 460 30" />
                    <path pathLength="100" d="M160 30 250 48" />
                    <path pathLength="100" d="M250 48 400 48" />
                    <path pathLength="100" d="M400 48 560 48" />
                    <path pathLength="100" d="M560 48 610 30" />
                    <path pathLength="100" d="M610 30 690 12" />
                    <path pathLength="100" d="M690 12 830 12" />
                    <path pathLength="100" d="M830 12 910 30" />
                    <path pathLength="100" d="M760 30 840 48" />
                    <path pathLength="100" d="M840 48 1000 48" />
                    <path pathLength="100" d="M1000 48 1060 30" />
                    <path pathLength="100" d="M1060 30 1130 12" />
                    <path pathLength="100" d="M1130 12 1300 12" />
                    <path pathLength="100" d="M1300 12 1440 30" />
                    <path pathLength="100" d="M1060 30 1140 48" />
                    <path pathLength="100" d="M1140 48 1290 48" />
                    <path pathLength="100" d="M1290 48 1440 30" />
                  </g>
                </g>
                <defs>
                  <radialGradient id={`aden-star-halo-${copy}`}>
                    <stop offset="0%" stopColor="#e6e0d1" stopOpacity="0.7" />
                    <stop offset="35%" stopColor="#d4bd90" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#d4bd90" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <g className="aden-path-banner__dots">
                  {PATH_BANNER_STARS.map(([x, y]) => (
                    <g
                      key={`${x}-${y}`}
                      className="aden-path-banner__star"
                      transform={`translate(${x} ${y})`}
                    >
                      <circle
                        className="aden-path-banner__star-halo"
                        r="6"
                        fill={`url(#aden-star-halo-${copy})`}
                      />
                      <circle className="aden-path-banner__star-core" r="1.5" />
                    </g>
                  ))}
                </g>
              </svg>
            ))}
          </div>
        </div>

        <section
          className="aden-image-plate"
          id="aden-image-plate"
          aria-labelledby="aden-image-plate-title"
        >
          <div className="aden-image-plate__copy" data-reveal="mist">
            <p className="aden-eyebrow">FIELD STUDY / THE FLOODPLAIN</p>
            <h2 id="aden-image-plate-title">
              A bridge built to <em>outlast the river.</em>
            </h2>
            <p>
              Water threads the old road and vanishes beneath the stonework.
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
              <span>THE OLD CAUSEWAY</span>
              <span>AFTER THE LAST RAIN</span>
            </figcaption>
            <ReflectionEffect className="aden-image-plate__reflection">
              <div className="aden-image-plate__frame">
                <img
                  src="/f136d24b153cdbb68ccd78983ec4d5f3.jpg"
                  alt="An ancient stone causeway crossing a green, mist-filled ravine."
                  loading="lazy"
                />
              </div>
            </ReflectionEffect>
          </figure>
        </section>

        <section
          className="aden-atlas"
          id="atlas"
          aria-labelledby="aden-atlas-title"
          ref={atlasRef}
        >
          <svg className="aden-atlas__filters" aria-hidden="true" focusable="false">
            <filter
              id="aden-atlas-ripple"
              x="-5%"
              y="-20%"
              width="110%"
              height="140%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                className="aden-atlas__ripple-noise"
                type="fractalNoise"
                baseFrequency="0.004 0.05"
                numOctaves="2"
                seed="7"
              />
              <feDisplacementMap
                className="aden-atlas__ripple-map"
                in="SourceGraphic"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </svg>
          <div className="aden-atlas__index">
            <span>01</span>
            <span>THE SHAPE OF ABSENCE</span>
          </div>
          <div className="aden-atlas__body">
            <h2 id="aden-atlas-title">
              <span className="aden-atlas__line">
                <span>A civilization</span>
              </span>
              <span className="aden-atlas__line">
                <em>without an end.</em>
              </span>
            </h2>
            <div className="aden-atlas__note">
              <p>
                They raised their monuments before there were names for stone.
                No road leads here. No map agrees on the way back.
              </p>
              <a href="#relics">
                Read the fragments <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="aden-atlas__rule" aria-hidden="true">
            <span />
          </div>
          <p className="aden-atlas__caption">
            SOME PLACES DO NOT WANT TO BE FOUND.
          </p>
        </section>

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
                  <img src={site.image} alt="" loading="lazy" />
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
                  {/* Anchored to the copy so it follows the text when even
                      entries flip the image to the left (or stack on mobile). */}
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
                  <img src={entry.image} alt="" loading="lazy" decoding="async" />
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
              <ObservatoryClock time={watch.time} />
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

        <section className="aden-dispatch" id="dispatch" aria-labelledby="aden-dispatch-title">
          <div className="aden-dispatch__seal" aria-hidden="true" data-reveal="seal">
            <span>ADEN</span>
            <span>39° N</span>
          </div>
          <div data-reveal="mist" style={revealDelay(0.15)}>
            <p className="aden-eyebrow">05 / A note from the margins</p>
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
            <p>06 / THE FINAL RECORD</p>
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
      </main>

      <footer className="aden-footer">
        <a className="aden-brand" href="#aden-top" aria-label="Aden, back to top">
          <span className="aden-brand__sigil" aria-hidden="true">A</span>
          <span>
            <strong>ADEN</strong>
            <small>THE WORLD REMAINS</small>
          </span>
        </a>
        <p>AN ATLAS OF PLACES THAT TIME LEFT BEHIND</p>
        <a href="/">Leave the atlas <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  )
}

export default AdenPage
