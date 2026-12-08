import { useState } from 'react'
import Monogram from '../../components/Monogram.tsx'
import { revealDelay } from '../../lib/motion.ts'
import { assaySteps, hallmark } from './homeContent.ts'

function AssayRoom() {
  const [strike, setStrike] = useState(0)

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

      <div className="home-anvil" data-reveal="strike">
        <div className="home-anvil__bench" key={strike}>
          <div className="home-anvil__die" aria-hidden="true">
            <span className="home-anvil__shaft" />
            <span className="home-anvil__head">
              <Monogram className="home-anvil__die-mark" />
            </span>
          </div>
          <div className="home-anvil__leaf">
            <span className="home-anvil__grain" aria-hidden="true" />
            <span className="home-anvil__flash" aria-hidden="true" />
            <p className="home-anvil__mark" role="img" aria-label={`Hallmark: monogram, lot ${hallmark.lot}, date letter ${hallmark.dateLetter}`}>
              <span className="home-anvil__cartouche" aria-hidden="true">
                <Monogram className="home-anvil__mark-monogram" />
              </span>
              <span className="home-anvil__cartouche" aria-hidden="true">
                {hallmark.lot}
              </span>
              <span className="home-anvil__cartouche" aria-hidden="true">
                {hallmark.dateLetter}
              </span>
            </p>
          </div>
          <span className="home-anvil__block" aria-hidden="true" />
        </div>
        <button className="home-anvil__again" type="button" onClick={() => setStrike((count) => count + 1)}>
          Strike again
        </button>
      </div>
    </section>
  )
}

export default AssayRoom
