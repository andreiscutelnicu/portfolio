import { revealDelay } from '../../lib/motion.ts'
import { house } from './homeContent.ts'

function HouseSection() {
  const { image, ledger } = house

  return (
    <section className="home-house emporium-container" aria-labelledby="home-house-title">
      <div className="home-house__copy">
        <p className="emporium-label" data-reveal="rise">
          The house
        </p>
        <h2 className="home-house__title" id="home-house-title" data-reveal="rise" style={revealDelay(0.1)}>
          A house that keeps no shopfront, only a register.
        </h2>
        <div className="home-house__text" data-reveal="rise" style={revealDelay(0.2)}>
          <p>
            For as long as there has been a register, EMPORIUM has kept it. Objects arrive by letter, by inheritance and
            occasionally by themselves. Each is examined before it is offered, and most are not offered at all.
          </p>
          <p>
            Those that remain are shown quietly, one at a time, to people who will keep them well. We call them keepers.
            The objects seem to prefer it.
          </p>
        </div>
        <dl className="home-ledger" data-reveal="rise" style={revealDelay(0.3)}>
          {ledger.map((entry) => (
            <div key={entry.label}>
              <dt>{entry.label}</dt>
              <dd>{entry.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="home-house__plate">
        <div className="home-house__doors" data-reveal="clip">
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 900px) 52vw, 100vw"
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption className="home-house__caption">
          <span>Plate I</span> The north gallery
        </figcaption>
      </figure>
    </section>
  )
}

export default HouseSection
