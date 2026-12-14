import { useCallback, useRef } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import { usePinnedProgress } from './labMotion.ts'
import './LabPoster.css'

const MERIDIANS = [92, 70, 44, 16]
const PARALLELS = [-60, -30, 0, 30, 60]

function LabPoster() {
  const posterRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const showFrame = useCallback((progress: number) => {
    if (frameRef.current) frameRef.current.textContent = String(Math.round(progress * 120)).padStart(3, '0')
  }, [])

  usePinnedProgress(posterRef, !prefersReducedMotion, showFrame)

  return (
    <div className={`lab-poster${prefersReducedMotion ? ' is-static' : ''}`} ref={posterRef}>
      <div className="lab-poster__stage">
        <p className="lab-poster__label" aria-hidden="true">SCROLL-LINKED · 3 LAYERS</p>

        <p className="lab-poster__title">
          <span className="lab-poster__line" data-direction="right">Every pixel</span>
          <span className="lab-poster__line is-outline" data-direction="left">you scroll</span>
          <span className="lab-poster__line" data-direction="right">is a frame.</span>
        </p>

        <svg className="lab-poster__globe" viewBox="-110 -110 220 220" aria-hidden="true" focusable="false">
          <circle className="lab-poster__disc" r="100" />
          {MERIDIANS.map((rx) => (
            <ellipse key={rx} className="lab-poster__wire" rx={rx} ry="100" />
          ))}
          {PARALLELS.map((latitude) => {
            const y = Math.sin((latitude * Math.PI) / 180) * 100
            const rx = Math.cos((latitude * Math.PI) / 180) * 100
            return <ellipse key={latitude} className="lab-poster__wire" cy={y} rx={rx} ry={rx * 0.18} />
          })}
          <circle className="lab-poster__rim" r="100" />
          <g className="lab-poster__orbit">
            <ellipse className="lab-poster__orbit-path" rx="108" ry="34" />
            <circle className="lab-poster__satellite" cx="108" r="4" />
          </g>
        </svg>

        <p className="lab-poster__copy">
          One progress value from 0 to 1, written to a CSS variable once per frame. Every layer reads it with its own
          multiplier.
        </p>
        <p className="lab-poster__counter" aria-hidden="true">
          <span>FRAME</span> <span ref={frameRef}>{prefersReducedMotion ? '060' : '000'}</span> / 120
        </p>
      </div>
    </div>
  )
}

export default LabPoster
