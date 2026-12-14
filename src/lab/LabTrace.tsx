import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import {
  TRACE_LOOP_SECONDS,
  TRACE_POINTS,
  TRACE_SEGMENTS,
  TRACE_TILE_COUNT,
  TRACE_TILE_HEIGHT,
  TRACE_TILE_WIDTH,
  smoothstep,
  traceValueAt,
} from './labTrace.ts'
import './LabTrace.css'

const HEAD_POSITION = 0.72
const formatValue = (y: number) => ((TRACE_TILE_HEIGHT - y) / TRACE_TILE_HEIGHT).toFixed(2)

function LabTrace() {
  const bandRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLSpanElement>(null)
  const valueRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const band = bandRef.current
    const track = trackRef.current
    if (!band || !track || prefersReducedMotion) return

    const tiles = Array.from(track.children, (tile) => ({
      paths: tile.querySelectorAll<SVGPathElement>('.lab-trace__line path'),
      pulses: tile.querySelectorAll<SVGCircleElement>('.lab-trace__pulse'),
      points: tile.querySelectorAll<SVGCircleElement>('.lab-trace__point'),
    }))

    const measure = () => ({
      width: band.clientWidth,
      scale: (track.firstElementChild?.getBoundingClientRect().width || TRACE_TILE_WIDTH) / TRACE_TILE_WIDTH,
    })
    let size = measure()
    const resizeObserver = new ResizeObserver(() => {
      size = measure()
    })
    resizeObserver.observe(band)

    let elapsed = 0
    let last = 0
    let frameId = 0

    const animate = (now: number) => {
      elapsed += last ? Math.min(64, now - last) : 0
      last = now
      const { width, scale } = size
      const offset = ((elapsed / 1000 / TRACE_LOOP_SECONDS) * TRACE_TILE_WIDTH) % TRACE_TILE_WIDTH
      const headX = offset + (width * HEAD_POSITION) / scale
      const headY = traceValueAt(headX)

      track.style.transform = `translate3d(${(-offset * scale).toFixed(2)}px, 0, 0)`
      if (markerRef.current) markerRef.current.style.transform = `translate3d(0, ${(headY * scale).toFixed(2)}px, 0)`
      if (valueRef.current) valueRef.current.textContent = formatValue(headY)

      tiles.forEach(({ paths, pulses, points }, tileIndex) => {
        const localHead = headX - tileIndex * TRACE_TILE_WIDTH

        TRACE_SEGMENTS.forEach(({ start: [startX], end: [endX] }, index) => {
          const progress = Math.min(1, Math.max(0, (localHead - startX) / (endX - startX)))
          const settle = smoothstep((localHead - endX) / 240)
          paths[index].style.strokeDashoffset = `${100 - progress * 100}`
          paths[index].style.opacity = progress > 0 ? `${1 - settle * 0.65}` : '0'
        })

        TRACE_POINTS.forEach(([x], index) => {
          const since = localHead - x
          const lit = smoothstep((since + 10) / 30)
          const pulse = since < 0 ? 0 : 1 - smoothstep(since / 160)
          points[index].style.opacity = `${lit * (0.35 + pulse * 0.65)}`
          pulses[index].style.opacity = `${pulse * 0.5}`
          pulses[index].style.transform = `scale(${0.4 + (1 - pulse) * 1.6})`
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
    visibility.observe(band)

    return () => {
      window.cancelAnimationFrame(frameId)
      visibility.disconnect()
      resizeObserver.disconnect()
    }
  }, [prefersReducedMotion])

  return (
    <div className={`lab-trace${prefersReducedMotion ? ' is-static' : ''}`}>
      <div className="lab-trace__header">
        <p className="lab-trace__title">Signal</p>
        <p className="lab-trace__value" aria-hidden="true">
          <b ref={valueRef}>{formatValue(TRACE_POINTS[0][1])}</b>
        </p>
      </div>
      <div className="lab-trace__band" aria-hidden="true" ref={bandRef}>
        <div className="lab-trace__track" ref={trackRef}>
          {Array.from({ length: TRACE_TILE_COUNT }, (_, tile) => (
            <svg
              key={tile}
              className="lab-trace__tile"
              viewBox={`0 0 ${TRACE_TILE_WIDTH} ${TRACE_TILE_HEIGHT}`}
              focusable="false"
            >
              <g className="lab-trace__line">
                {TRACE_SEGMENTS.map(({ start, end }) => (
                  <path key={`${start}-${end}`} pathLength="100" d={`M${start.join(' ')} ${end.join(' ')}`} />
                ))}
              </g>
              {TRACE_POINTS.map(([x, y], index) => (
                <g key={index} transform={`translate(${x} ${y})`}>
                  <circle className="lab-trace__pulse" r="8" />
                  <circle className="lab-trace__point" r="2.5" />
                </g>
              ))}
            </svg>
          ))}
        </div>
        <span className="lab-trace__head">
          <span className="lab-trace__marker" ref={markerRef} />
        </span>
      </div>
    </div>
  )
}

export default LabTrace
