import Monogram from '../../components/Monogram.tsx'
import { revealDelay } from '../../lib/motion.ts'
import { promises } from '../../app/houseContent.ts'

function HousePromise() {
  return (
    <section className="collection-promise" aria-labelledby="collection-promise-title">
      <h2 className="visually-hidden" id="collection-promise-title">
        What every lot carries
      </h2>
      <Monogram className="collection-promise__mark" />
      <ul className="collection-promise__list">
        {promises.map((promise, index) => (
          <li key={promise.title} data-reveal="lift" style={revealDelay(index * 0.1)}>
            <span className="collection-promise__numeral" aria-hidden="true">
              {promise.numeral}
            </span>
            <h3>{promise.title}</h3>
            <p>{promise.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default HousePromise
