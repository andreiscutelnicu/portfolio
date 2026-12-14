import { useEffect, useState } from 'react'
import { revealDelay } from '../useScrollReveal.ts'
import { watches } from './adenData.ts'
import ObservatoryHorizon from './ObservatoryHorizon.tsx'

export default function AdenObservatory({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const [selectedWatch, setSelectedWatch] = useState(0)
  const [dialRotation, setDialRotation] = useState(0)
  const watch = watches[selectedWatch]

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

  return (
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
  )
}
