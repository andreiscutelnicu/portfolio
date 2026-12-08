import Monogram from '../../components/Monogram.tsx'
import { revealDelay } from '../../lib/motion.ts'
import { letters } from './homeContent.ts'

function Correspondence() {
  return (
    <section className="home-letters emporium-container" aria-labelledby="home-letters-title">
      <header className="home-letters__head">
        <p className="emporium-label" data-reveal="rise">
          Correspondence
        </p>
        <h2 className="home-letters__title" id="home-letters-title" data-reveal="rise" style={revealDelay(0.1)}>
          Letters from keepers.
        </h2>
      </header>
      <ul className="home-letters__list">
        {letters.map((letter, index) => (
          <li className="home-letter" key={letter.from} data-reveal="open" style={revealDelay(index * 0.18)}>
            <span className="home-letter__flap" aria-hidden="true">
              <span className="home-letter__seal">
                <Monogram className="home-letter__seal-mark" />
              </span>
            </span>
            <figure className="home-letter__body">
              <blockquote className="home-letter__quote">
                <p>{letter.quote}</p>
              </blockquote>
              <figcaption className="home-letter__from">{letter.from}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Correspondence
