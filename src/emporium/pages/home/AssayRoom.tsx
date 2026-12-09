import { useEffect, useState } from 'react'
import Monogram from '../../components/Monogram.tsx'
import { revealDelay } from '../../lib/motion.ts'
import { assayRoomImage, assaySteps, hallmark } from './homeContent.ts'

function AssayRoom() {
  const [strike, setStrike] = useState(0)
  const [bar, setBar] = useState(0)
  const [phase, setPhase] = useState<'idle' | 'impact' | 'stamped' | 'exit' | 'enter'>('idle')
  const [barStamped, setBarStamped] = useState(false)

  useEffect(() => {
    if (phase === 'idle') return

    const duration = phase === 'impact' ? 650 : phase === 'stamped' ? 700 : 1050
    const timer = window.setTimeout(() => {
      if (phase === 'impact') {
        setBarStamped(true)
        setPhase('stamped')
      }
      if (phase === 'stamped') setPhase('exit')
      if (phase === 'exit') {
        setBar((current) => current + 1)
        setBarStamped(false)
        setPhase('enter')
      }
      if (phase === 'enter') setPhase('idle')
    }, duration)

    return () => window.clearTimeout(timer)
  }, [phase])

  const lot = String(Number(hallmark.lot) + bar).padStart(4, '0')

  return (
    <section className="home-assay emporium-container" aria-labelledby="home-assay-title">
      <div className="home-assay__copy">
        <p className="emporium-label" data-reveal="rise">
          The assay room
        </p>
        <h2 className="home-assay__title" id="home-assay-title" data-reveal="rise" style={revealDelay(0.1)}>
          Nothing leaves the house without its mark.
        </h2>
        <ol className="home-assay__steps">
          {assaySteps.map((step, index) => (
            <li key={step.title} data-reveal="rise" style={revealDelay(0.2 + index * 0.1)}>
              <h3>
                <span aria-hidden="true">{['I', 'II', 'III'][index]}</span>
                {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div
        className="home-anvil"
        data-phase={phase}
        data-strike={strike % 2 === 0 ? 'even' : 'odd'}
        data-struck={strike > 0 || undefined}
        data-stamped={barStamped}
      >
        <div className="home-anvil__bench">
          <img
            className="home-anvil__scene"
            src={assayRoomImage.src}
            srcSet={assayRoomImage.srcSet}
            width={assayRoomImage.width}
            height={assayRoomImage.height}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          <span className="home-anvil__velvet" aria-hidden="true" />

          <div className="home-anvil__leaf" key={bar}>
            <svg className="home-anvil__ingot" viewBox="0 0 320 150" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="assay-top" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff1b8" />
                  <stop offset="0.28" stopColor="#e9c467" />
                  <stop offset="0.55" stopColor="#c8952e" />
                  <stop offset="0.78" stopColor="#efce72" />
                  <stop offset="1" stopColor="#b07a1f" />
                </linearGradient>
                <linearGradient id="assay-front" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#d9a63e" />
                  <stop offset="0.45" stopColor="#9a6517" />
                  <stop offset="1" stopColor="#5e3a0b" />
                </linearGradient>
                <linearGradient id="assay-bevel" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#8a5a14" />
                  <stop offset="0.5" stopColor="#fff6cf" />
                  <stop offset="1" stopColor="#8a5a14" />
                </linearGradient>
                <radialGradient id="assay-shadow">
                  <stop offset="0" stopColor="#000" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#000" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="assay-sheen-fill" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#fffdf2" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#fffdf2" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#fffdf2" stopOpacity="0" />
                </linearGradient>
                <clipPath id="assay-ingot-clip">
                  <path d="M62 20H258L286 88L304 132H16L34 88Z" />
                </clipPath>
              </defs>
              <ellipse cx="160" cy="136" rx="170" ry="12" fill="url(#assay-shadow)" />
              <path d="M34 88H286L304 132H16Z" fill="url(#assay-front)" />
              <path d="M16 132H304" stroke="#3d2507" strokeWidth="1.5" />
              <path d="M62 20H258L286 88H34Z" fill="url(#assay-bevel)" />
              <path d="M68 25H252L276 84H44Z" fill="url(#assay-top)" />
              <path d="M34 88H286" stroke="#fff3c4" strokeWidth="1.2" strokeOpacity="0.9" />
              <path d="M68 25H252" stroke="#fffbe8" strokeWidth="0.8" strokeOpacity="0.8" />
              <ellipse className="home-anvil__punch-shadow" cx="160" cy="56" rx="34" ry="9" fill="url(#assay-shadow)" />
              <g clipPath="url(#assay-ingot-clip)">
                <rect className="home-anvil__sheen" x="-60" y="0" width="40" height="150" fill="url(#assay-sheen-fill)" />
              </g>
            </svg>
            <p className="home-anvil__mark" role="img" aria-label={`Hallmark: monogram, lot ${lot}, date letter ${hallmark.dateLetter}`}>
              <span className="home-anvil__cartouche" aria-hidden="true">
                <Monogram className="home-anvil__mark-monogram" />
              </span>
              <span className="home-anvil__cartouche" aria-hidden="true">
                {lot}
              </span>
              <span className="home-anvil__cartouche" aria-hidden="true">
                {hallmark.dateLetter}
              </span>
            </p>
          </div>

          <svg className="home-anvil__press" viewBox="0 0 400 500" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="assay-steel" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#4a4750" />
                <stop offset="0.3" stopColor="#f1f0ec" />
                <stop offset="0.55" stopColor="#a9a6ae" />
                <stop offset="0.8" stopColor="#d8d6da" />
                <stop offset="1" stopColor="#54515a" />
              </linearGradient>
              <linearGradient id="assay-gilt" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#6e4c12" />
                <stop offset="0.32" stopColor="#f6dc8c" />
                <stop offset="0.6" stopColor="#c5a04a" />
                <stop offset="1" stopColor="#5e3f0d" />
              </linearGradient>
              <pattern id="assay-knurl" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <path d="M0 0V5" stroke="#2b2830" strokeOpacity="0.45" strokeWidth="1" />
              </pattern>
            </defs>
            <g className="home-anvil__die">
              <rect x="193" y="-20" width="14" height="246" fill="url(#assay-steel)" />
              <rect x="189" y="150" width="22" height="64" fill="url(#assay-steel)" />
              <rect x="189" y="150" width="22" height="64" fill="url(#assay-knurl)" />
              <rect x="184" y="226" width="32" height="5" fill="url(#assay-gilt)" />
              <rect x="181" y="231" width="38" height="12" fill="url(#assay-gilt)" />
              <rect x="184" y="243" width="32" height="4" fill="url(#assay-gilt)" />
              <path d="M182 247H218L212 304H188Z" fill="url(#assay-steel)" />
              <path d="M186 262H214M187 270H213M188 278H212" stroke="#3f3c44" strokeOpacity="0.35" strokeWidth="0.75" />
              <rect x="185" y="304" width="30" height="4" fill="url(#assay-gilt)" />
              <path d="M180 308H220V338L214 346H186L180 338Z" fill="url(#assay-steel)" />
              <path d="M180 308H220" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="0.75" />
            </g>
            <g className="home-anvil__glints" fill="#fff8dc">
              <path d="M164 344L166 338L168 344L174 346L168 348L166 354L164 348L158 346Z" />
              <path d="M232 340L233.5 335L235 340L240 341.5L235 343L233.5 348L232 343L227 341.5Z" />
              <path d="M262 376L263 372L264 376L268 377L264 378L263 382L262 378L258 377Z" />
            </g>
          </svg>
        </div>

        <p className="home-anvil__caption" aria-live="polite">
          Lot {lot}
          <span aria-hidden="true"> · </span>
          Date letter {hallmark.dateLetter}
        </p>
        <button
          className="home-anvil__again"
          type="button"
          disabled={phase !== 'idle'}
          onClick={() => {
            setStrike((count) => count + 1)
            setPhase('impact')
          }}
        >
          Strike again
        </button>
      </div>
    </section>
  )
}

export default AssayRoom
