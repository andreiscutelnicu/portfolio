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
          <div className="home-anvil__die" aria-hidden="true">
            <span className="home-anvil__shaft" />
            <span className="home-anvil__head">
              <Monogram className="home-anvil__die-mark" />
            </span>
          </div>
          <div className="home-anvil__leaf" key={bar}>
            <span className="home-anvil__grain" aria-hidden="true" />
            <span className="home-anvil__flash" aria-hidden="true" />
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
          <span className="home-anvil__block" aria-hidden="true" />
        </div>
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
