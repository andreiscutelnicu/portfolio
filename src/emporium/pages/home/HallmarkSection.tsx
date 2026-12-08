import { useRef, type CSSProperties } from 'react'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import { getCollection, getProduct } from '../../catalog/queries.ts'
import Monogram from '../../components/Monogram.tsx'
import { useMediaQuery, useStickySteps } from '../../lib/motion.ts'
import { hallmarkSample, hallmarkSteps } from './homeContent.ts'

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

function LotReel({ lot }: { lot: string }) {
  return (
    <span className="home-reel">
      {lot.split('').map((digit, index) => (
        <span
          className="home-reel__column"
          key={index}
          style={{ '--digit': Number(digit), '--column': index } as CSSProperties}
        >
          {DIGITS.map((value) => (
            <span key={value}>{value}</span>
          ))}
        </span>
      ))}
    </span>
  )
}

function HallmarkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const roomy = useMediaQuery('(min-width: 56.25em) and (min-height: 40em)')
  const pinned = roomy && !reducedMotion
  const step = useStickySteps(sectionRef, hallmarkSteps.length, pinned)

  const product = getProduct(hallmarkSample.productSlug)
  if (!product) return null
  const collection = getCollection(product.collection)
  const image = product.images[0]

  return (
    <section
      className={`home-hallmark${pinned ? ' is-pinned' : ''}`}
      ref={sectionRef}
      aria-labelledby="home-hallmark-title"
    >
      <div className="home-hallmark__pin">
        <div className="emporium-container home-hallmark__inner">
          <header className="home-hallmark__head">
            <p className="emporium-label">The hallmark</p>
            <h2 className="home-hallmark__title" id="home-hallmark-title">
              Three acts before anything is offered.
            </h2>
          </header>

          <ol className="home-hallmark__steps">
            {hallmarkSteps.map((item, index) => (
              <li className="home-hallmark__step" data-active={index === step || undefined} key={item.title}>
                <h3>
                  <span className="home-hallmark__numeral" aria-hidden="true">
                    {['I', 'II', 'III'][index]}
                  </span>
                  {item.title}
                </h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>

          <div className="home-hallmark__stage" data-step={step} aria-hidden="true">
            <div className="home-assay">
              <img
                className="home-assay__object"
                src={image.src}
                srcSet={image.srcSet}
                sizes="(min-width: 900px) 18rem, 50vw"
                width={image.width}
                height={image.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="home-assay__loupe">
                <span className="home-assay__crosshair" />
              </span>
            </div>

            <div className="home-entry">
              <p className="home-entry__head">Entry in the register</p>
              <dl className="home-entry__rows">
                <div>
                  <dt>Lot</dt>
                  <dd>
                    <LotReel lot={hallmarkSample.lot} />
                  </dd>
                </div>
                <div>
                  <dt>Artefact</dt>
                  <dd>{product.name}</dd>
                </div>
                <div>
                  <dt>Collection</dt>
                  <dd>{collection?.name}</dd>
                </div>
                <div>
                  <dt>Provenance</dt>
                  <dd>{product.provenance}</dd>
                </div>
              </dl>
              <div className="home-entry__mark">
                <span className="home-stamp">
                  <span className="home-stamp__face">
                    <Monogram className="home-stamp__monogram" />
                  </span>
                </span>
                <span className="home-stamp">
                  <span className="home-stamp__face">{hallmarkSample.lot}</span>
                </span>
                <span className="home-stamp">
                  <span className="home-stamp__face">{hallmarkSample.dateLetter}</span>
                </span>
                <span className="home-entry__flash" />
              </div>
            </div>
          </div>

          <span className="home-hallmark__progress" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

export default HallmarkSection
