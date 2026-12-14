import { useEffect, useState } from 'react'

const LOADER_HOLD_DURATION = 900
const LOADER_FADE_DURATION = 400

export default function AdenLoadingOverlay({ onDone }: { onDone: () => void }) {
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
