import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'

type Point = readonly [x: number, y: number]

const TOP = 12
const MIDDLE = 30
const BOTTOM = 48

/** One tile of the route as runs of connected points, each read left to right.
 * Every run starts and ends on the middle line so tiles join seamlessly. */
const ROUTE: readonly (readonly Point[])[] = [
  [[0, MIDDLE], [160, MIDDLE], [310, MIDDLE], [460, MIDDLE], [610, MIDDLE],
    [760, MIDDLE], [910, MIDDLE], [1060, MIDDLE], [1210, MIDDLE], [1440, MIDDLE]],
  [[160, MIDDLE], [240, TOP], [380, TOP], [460, MIDDLE]],
  [[160, MIDDLE], [250, BOTTOM], [400, BOTTOM], [560, BOTTOM], [610, MIDDLE]],
  [[610, MIDDLE], [690, TOP], [830, TOP], [910, MIDDLE]],
  [[760, MIDDLE], [840, BOTTOM], [1000, BOTTOM], [1060, MIDDLE]],
  [[1060, MIDDLE], [1130, TOP], [1300, TOP], [1440, MIDDLE]],
  [[1060, MIDDLE], [1140, BOTTOM], [1290, BOTTOM], [1440, MIDDLE]],
]

const SEGMENTS = ROUTE.flatMap((run) =>
  run.slice(1).map((end, index) => ({ start: run[index], end })),
)

/** Every distinct point on the route, in first-seen order. */
const STARS = [...new Map(ROUTE.flat().map((point) => [point.join(), point])).values()]

const TILE_WIDTH = 1440
/** Enough tiles to cover viewports up to two tiles wide while scrolling one. */
const TILE_COUNT = 3
const SCROLL_SPEED = TILE_WIDTH / 32000 // px per ms
/** Where the traveller holds on screen, as a fraction of the banner width. */
const TRAVELLER_POSITION = 0.72

function smoothstep(value: number) {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}

/**
 * A constellation route that scrolls endlessly between the hero and the first
 * section. A traveller moves along it at the same speed the tiles scroll, so
 * it holds a fixed spot on screen while drawn lines trail behind it. Timing is
 * driven purely by x, so lines meeting at a star arrive together.
 */
function AdenPathBanner() {
  const bannerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const banner = bannerRef.current
    const track = trackRef.current
    if (!banner || !track || prefersReducedMotion) return

    const tiles = Array.from(track.children, (tile) => ({
      paths: tile.querySelectorAll<SVGPathElement>('.aden-path-banner__route path'),
      halos: tile.querySelectorAll<SVGCircleElement>('.aden-path-banner__star-halo'),
      cores: tile.querySelectorAll<SVGCircleElement>('.aden-path-banner__star-core'),
    }))

    let bannerWidth = banner.clientWidth
    const resizeObserver = new ResizeObserver(() => {
      bannerWidth = banner.clientWidth
    })
    resizeObserver.observe(banner)

    const startedAt = performance.now()
    let frameId = 0

    const animate = (now: number) => {
      const elapsed = now - startedAt
      const tileOffset = (elapsed * SCROLL_SPEED) % TILE_WIDTH
      const travellerX = tileOffset + bannerWidth * TRAVELLER_POSITION
      const seconds = elapsed / 1000

      track.style.transform = `translate3d(${-tileOffset}px, 0, 0)`

      tiles.forEach(({ paths, halos, cores }, tileIndex) => {
        const headX = travellerX - tileIndex * TILE_WIDTH

        SEGMENTS.forEach(({ start: [startX], end: [endX] }, index) => {
          const progress = Math.min(1, Math.max(0, (headX - startX) / (endX - startX)))
          // Once drawn, a segment dims gradually to its resting brightness.
          const settle = smoothstep((headX - endX) / 160)

          paths[index].style.strokeDashoffset = `${100 - progress * 100}`
          paths[index].style.opacity = progress > 0 ? `${0.95 - settle * 0.67}` : '0'
        })

        STARS.forEach(([x, y], index) => {
          // How far the traveller has passed this star (negative = still ahead).
          const sinceArrival = headX - x
          const lit = smoothstep((sinceArrival + 30) / 60)
          const shine = sinceArrival < 20
            ? smoothstep((sinceArrival + 30) / 50)
            : 1 - smoothstep((sinceArrival - 20) / 140)
          // A fixed per-star phase keeps lit stars twinkling out of step.
          const twinkle = lit * Math.sin(seconds * 0.9 + x * 0.037 + y * 0.61)

          cores[index].style.opacity = `${0.3 + lit * 0.6 + twinkle * 0.06}`
          halos[index].style.opacity = `${lit * 0.35 + shine * 0.45 + twinkle * 0.05}`
          halos[index].style.transform = `scale(${0.8 + shine * 0.35})`
        })
      })

      frameId = window.requestAnimationFrame(animate)
    }

    frameId = window.requestAnimationFrame(animate)
    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
    }
  }, [prefersReducedMotion])

  return (
    <div className="aden-path-banner" aria-hidden="true" ref={bannerRef}>
      <div className="aden-path-banner__track" ref={trackRef}>
        {Array.from({ length: TILE_COUNT }, (_, tile) => (
          <svg
            key={tile}
            className="aden-path-banner__network"
            viewBox={`0 0 ${TILE_WIDTH} 60`}
            focusable="false"
          >
            <g className="aden-path-banner__route">
              {SEGMENTS.map(({ start, end }) => (
                <path
                  key={`${start}-${end}`}
                  pathLength="100"
                  d={`M${start.join(' ')} ${end.join(' ')}`}
                />
              ))}
            </g>
            <defs>
              <radialGradient id={`aden-star-halo-${tile}`}>
                <stop offset="0%" stopColor="#e6e0d1" stopOpacity="0.7" />
                <stop offset="35%" stopColor="#d4bd90" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#d4bd90" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g className="aden-path-banner__dots">
              {STARS.map(([x, y]) => (
                <g
                  key={`${x}-${y}`}
                  className="aden-path-banner__star"
                  transform={`translate(${x} ${y})`}
                >
                  <circle
                    className="aden-path-banner__star-halo"
                    r="6"
                    fill={`url(#aden-star-halo-${tile})`}
                  />
                  <circle className="aden-path-banner__star-core" r="1.5" />
                </g>
              ))}
            </g>
          </svg>
        ))}
      </div>
    </div>
  )
}

export default AdenPathBanner
