import { revealDelay } from '../useScrollReveal.ts'
import { chronicles } from './adenData.ts'

export default function AdenJournal() {
  return (
    <section
      className="aden-journal"
      id="chronicles"
      aria-labelledby="aden-journal-title"
    >
      <div className="aden-journal__header">
        <div data-reveal="mist">
          <p className="aden-eyebrow">03 / The written record</p>
          <h2 id="aden-journal-title">
            Fragments from
            <br />
            <em>a vanished age.</em>
          </h2>
        </div>
        <p data-reveal="mist" style={revealDelay(0.2)}>
          Field notes, half-kept histories, and the things that survived
          their authors.
        </p>
      </div>

      <div className="aden-journal__entries">
        {chronicles.map((entry, index) => (
          <article
            className="aden-journal__entry"
            data-reveal="line"
            key={entry.number}
          >
            <div className="aden-journal__copy" data-reveal="mist">
              <span className="aden-journal__index" aria-hidden="true">
                0{index + 1}
              </span>
              <p className="aden-journal__chapter">
                <span>{entry.number}</span>
                {entry.chapter}
              </p>
              <h3>{entry.title}</h3>
              <p className="aden-journal__description">
                {entry.description}
              </p>
              <p className="aden-journal__detail">{entry.detail}</p>
            </div>
            <figure
              className="aden-journal__figure"
              data-reveal="plate"
              style={revealDelay(0.15)}
            >
              <img
                src={entry.image.src}
                srcSet={entry.image.srcSet}
                sizes="(max-width: 760px) 92vw, 50vw"
                alt=""
                width={1344}
                height={768}
                loading="lazy"
                decoding="async"
              />
              <span className="aden-journal__frame" aria-hidden="true" />
              <figcaption>{entry.caption}</figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  )
}
