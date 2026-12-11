import { revealDelay } from '../useScrollReveal.ts'
import { buildNotes, buildReadings, gaugeTicks } from './buildNotes.ts'

const pad = (value: number) => String(value).padStart(2, '0')

function AdenColophon() {
  return (
    <section
      className="aden-colophon"
      id="colophon"
      aria-labelledby="aden-colophon-title"
    >
      <div className="aden-colophon__intro" data-reveal="mist">
        <p className="aden-eyebrow">08 / Colophon</p>
        <h2 id="aden-colophon-title">
          How this atlas
          <br />
          <em>was made.</em>
        </h2>
        <p>
          Field notes from the build, for anyone who reads to the last page.
        </p>
      </div>

      <ol className="aden-colophon__notes">
        {buildNotes.map((note, index) => (
          <li
            className="aden-colophon__note"
            data-reveal="mist"
            style={revealDelay((index % 3) * 0.12)}
            key={note.title}
          >
            <span className="aden-colophon__number" aria-hidden="true">
              N° {pad(index + 1)}
            </span>
            <h3>{note.title}</h3>
            <p>{note.body}</p>
          </li>
        ))}
      </ol>

      <div className="aden-colophon__readings" data-reveal="line">
        <p className="aden-colophon__label">Instrument readings</p>

        <ul className="aden-colophon__gauges">
          {buildReadings.scores.map((score) => (
            <li className="aden-colophon__gauge" key={score.label}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                {gaugeTicks.map((tick) => (
                  <line
                    className={`aden-colophon__tick${tick.major ? ' aden-colophon__tick--major' : ''}`}
                    x1={tick.from.x}
                    y1={tick.from.y}
                    x2={tick.to.x}
                    y2={tick.to.y}
                    key={tick.index}
                  />
                ))}
                <circle className="aden-colophon__track" cx="50" cy="50" r="38" />
                <circle
                  className="aden-colophon__arc"
                  cx="50"
                  cy="50"
                  r="38"
                  pathLength="100"
                  style={{ strokeDashoffset: 100 - score.value }}
                />
              </svg>
              <span className="aden-colophon__value">{score.value}</span>
              <span className="aden-colophon__gauge-label">{score.label}</span>
            </li>
          ))}
        </ul>

        <dl className="aden-colophon__vitals">
          {buildReadings.vitals.map((vital) => (
            <div key={vital.label}>
              <dt>{vital.label}</dt>
              <dd>{vital.value}</dd>
            </div>
          ))}
        </dl>

        <div className="aden-colophon__method">
          <p>{buildReadings.method}</p>
          <p>{buildReadings.note}</p>
          <a href={buildReadings.verifyUrl} target="_blank" rel="noreferrer">
            Run it yourself <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default AdenColophon
