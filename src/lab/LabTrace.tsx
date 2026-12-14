import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import {
  TRACE_LOOP_SECONDS,
  TRACE_NODES,
  TRACE_RUNS,
  TRACE_SEGMENTS,
  TRACE_TILE_COUNT,
  TRACE_TILE_HEIGHT,
  TRACE_TILE_WIDTH,
  smoothstep,
} from './labTrace.ts'
import './LabTrace.css'

const TRAVELLER_POSITION = 0.72

function LabTrace() {
  const bannerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const banner = bannerRef.current
    const track = trackRef.current
    if (!banner || !track || prefersReducedMotion) return

    const tiles = Array.from(track.children, (tile) => ({
      paths: tile.querySelectorAll<SVGPathElement>('.lab-trace__route path'),
      halos: tile.querySelectorAll<SVGCircleElement>('.lab-trace__halo'),
      cores: tile.querySelectorAll<SVGCircleElement>('.lab-trace__core'),
    }))

    let bannerWidth = banner.clientWidth
    let tileWidth = (track.firstElementChild as SVGSVGElement | null)?.getBoundingClientRect().width || TRACE_TILE_WIDTH
    const resizeObserver = new ResizeObserver(() => {
      bannerWidth = banner.clientWidth
      tileWidth = (track.firstElementChild as SVGSVGElement | null)?.getBoundingClientRect().width || TRACE_TILE_WIDTH
    })
    resizeObserver.observe(banner)

    let elapsed = 0
    let last = 0
    let frameId = 0

    const animate = (now: number) => {
      elapsed += last ? Math.min(64, now - last) : 0
      last = now
      const scale = tileWidth / TRACE_TILE_WIDTH
      const tileOffset = ((elapsed / 1000 / TRACE_LOOP_SECONDS) * TRACE_TILE_WIDTH) % TRACE_TILE_WIDTH
      const travellerX = tileOffset + (bannerWidth * TRAVELLER_POSITION) / scale
      const seconds = elapsed / 1000

      track.style.transform = `translate3d(${(-tileOffset * scale).toFixed(2)}px, 0, 0)`

      tiles.forEach(({ paths, halos, cores }, tileIndex) => {
        const headX = travellerX - tileIndex * TRACE_TILE_WIDTH

        TRACE_SEGMENTS.forEach(({ start: [startX], end: [endX] }, index) => {
          const progress = Math.min(1, Math.max(0, (headX - startX) / (endX - startX)))
          const settle = smoothstep((headX - endX) / 160)
          paths[index].style.strokeDashoffset = `${100 - progress * 100}`
          paths[index].style.opacity = progress > 0 ? `${0.95 - settle * 0.67}` : '0'
        })

        TRACE_NODES.forEach(([x, y], index) => {
          const sinceArrival = headX - x
          const lit = smoothstep((sinceArrival + 30) / 60)
          const shine =
            sinceArrival < 20 ? smoothstep((sinceArrival + 30) / 50) : 1 - smoothstep((sinceArrival - 20) / 140)
          const twinkle = lit * Math.sin(seconds * 0.9 + x * 0.037 + y * 0.61)
          cores[index].style.opacity = `${0.3 + lit * 0.6 + twinkle * 0.06}`
          halos[index].style.opacity = `${lit * 0.35 + shine * 0.45 + twinkle * 0.05}`
          halos[index].style.transform = `scale(${0.8 + shine * 0.35})`
        })
      })

      frameId = window.requestAnimationFrame(animate)
    }

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !frameId) {
        last = 0
        frameId = window.requestAnimationFrame(animate)
      } else if (!entry.isIntersecting && frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    })
    visibility.observe(banner)

    return () => {
      window.cancelAnimationFrame(frameId)
      visibility.disconnect()
      resizeObserver.disconnect()
    }
  }, [prefersReducedMotion])

  return (
    <div className="lab-trace">
      <div className="lab-trace__band" aria-hidden="true" ref={bannerRef}>
        <div className="lab-trace__track" ref={trackRef}>
          {Array.from({ length: TRACE_TILE_COUNT }, (_, tile) => (
            <svg
              key={tile}
              className="lab-trace__tile"
              viewBox={`0 0 ${TRACE_TILE_WIDTH} ${TRACE_TILE_HEIGHT}`}
              focusable="false"
            >
              <defs>
                <radialGradient id={`lab-trace-halo-${tile}`}>
                  <stop offset="0%" stopColor="#fff3dc" stopOpacity="0.8" />
                  <stop offset="35%" stopColor="#ff8a24" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ff8a24" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g className="lab-trace__route">
                {TRACE_SEGMENTS.map(({ start, end }) => (
                  <path key={`${start}-${end}`} pathLength="100" d={`M${start.join(' ')} ${end.join(' ')}`} />
                ))}
              </g>
              <g className="lab-trace__nodes">
                {TRACE_NODES.map(([x, y]) => (
                  <g key={`${x}-${y}`} className="lab-trace__node" transform={`translate(${x} ${y})`}>
                    <circle className="lab-trace__halo" r="6" fill={`url(#lab-trace-halo-${tile})`} />
                    <circle className="lab-trace__core" r="1.5" />
                  </g>
                ))}
              </g>
            </svg>
          ))}
        </div>
        <span className="lab-trace__head" />
      </div>
      <dl className="lab-trace__legend">
        <div>
          <dt>Runs</dt>
          <dd>{String(TRACE_RUNS).padStart(2, '0')}</dd>
        </div>
        <div>
          <dt>Segments</dt>
          <dd>{TRACE_SEGMENTS.length}</dd>
        </div>
        <div>
          <dt>Nodes</dt>
          <dd>{TRACE_NODES.length}</dd>
        </div>
        <div>
          <dt>Loop</dt>
          <dd>{TRACE_LOOP_SECONDS} s</dd>
        </div>
      </dl>
    </div>
  )
}

export default LabTrace
