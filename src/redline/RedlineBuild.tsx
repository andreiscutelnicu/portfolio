import type { CSSProperties } from 'react'
import { useInView } from '../useInView.ts'
import { BUILD_NOTES, BUILD_READINGS, METER_SEGMENTS } from './buildSheet.ts'

const pad = (value: number) => String(value).padStart(2, '0')

function RedlineBuild() {
  const { ref, inView } = useInView<HTMLElement>(0.15)

  return (
    <section
      className={`redline-build${inView ? ' is-visible' : ''}`}
      id="build"
      aria-labelledby="redline-build-title"
      ref={ref}
    >
      <div className="redline-build__intro">
        <p className="redline-eyebrow">
          <span>08</span> BUILD SHEET
        </p>
        <h2 className="redline-build__title" id="redline-build-title">
          <span className="redline-reveal-line"><span>Built</span></span>
          <span className="redline-reveal-line"><span>to spec.</span></span>
        </h2>
        <p className="redline-build__copy">
          How the page is engineered, and how it measures on a mid-range phone.
        </p>
      </div>

      <ol className="redline-build__notes">
        {BUILD_NOTES.map((note, index) => (
          <li
            className="redline-build__note"
            key={note.title}
            style={{ '--index': index } as CSSProperties}
          >
            <span className="redline-build__code" aria-hidden="true">
              N.{pad(index + 1)}
            </span>
            <h3>{note.title}</h3>
            <p>{note.body}</p>
          </li>
        ))}
      </ol>

      <div className="redline-build__readings">
        <p className="redline-build__label">TEST READOUT</p>

        <ul className="redline-build__meters">
          {BUILD_READINGS.scores.map((score, index) => {
            const lit = Math.round((score.value / 100) * METER_SEGMENTS)
            return (
              <li
                className="redline-build__meter"
                key={score.label}
                style={{ '--index': index } as CSSProperties}
              >
                <span className="redline-build__meter-label">{score.label}</span>
                <span className="redline-build__meter-value">{score.value}</span>
                <span className="redline-build__segments" aria-hidden="true">
                  {Array.from({ length: METER_SEGMENTS }, (_, segment) => (
                    <span
                      className={segment < lit ? 'is-lit' : undefined}
                      style={{ '--segment': segment } as CSSProperties}
                      key={segment}
                    />
                  ))}
                </span>
              </li>
            )
          })}
        </ul>

        <dl className="redline-build__vitals">
          {BUILD_READINGS.vitals.map((vital) => (
            <div key={vital.label}>
              <dt>{vital.label}</dt>
              <dd>{vital.value}</dd>
            </div>
          ))}
        </dl>

        <div className="redline-build__method">
          <p>{BUILD_READINGS.method}</p>
          <a href={BUILD_READINGS.verifyUrl} target="_blank" rel="noreferrer">
            RUN IT YOURSELF <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default RedlineBuild
