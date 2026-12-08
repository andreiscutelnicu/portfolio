import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import { getCollection, getProduct } from '../../catalog/queries.ts'
import { formatPrice } from '../../lib/format.ts'
import { revealDelay } from '../../lib/motion.ts'
import { dossier, type DossierCallout } from './homeContent.ts'

function calloutStyle(callout: DossierCallout, index: number): CSSProperties {
  return {
    '--x': `${callout.x}%`,
    '--y': `${callout.y}%`,
    '--emporium-delay': `${0.25 + index * 0.15}s`,
  } as CSSProperties
}

function ProvenanceDossier() {
  const [focused, setFocused] = useState<string | null>(null)
  const product = getProduct(dossier.productSlug)
  if (!product) return null
  const collection = getCollection(product.collection)
  const image = product.images[0]

  return (
    <section className="home-dossier" aria-labelledby="home-dossier-title">
      <div className="emporium-container home-dossier__inner">
        <header className="home-dossier__head">
          <p className="emporium-label" data-reveal="rise">
            Provenance dossier · Lot {product.lot}
          </p>
          <h2 className="home-dossier__title" id="home-dossier-title" data-reveal="rise" style={revealDelay(0.1)}>
            {product.name}
          </h2>
          <p className="home-dossier__lede" data-reveal="rise" style={revealDelay(0.2)}>
            {product.description[0]}
          </p>
        </header>

        <div className="home-dossier__sheet" data-reveal="draw">
          <div className="home-dossier__figure">
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(min-width: 900px) 36rem, 80vw"
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading="lazy"
              decoding="async"
            />
            {dossier.callouts.map((callout, index) => (
              <span
                className={`home-dossier__marker home-dossier__marker--${callout.side}`}
                data-focused={focused === callout.id || undefined}
                style={calloutStyle(callout, index)}
                key={callout.id}
                aria-hidden="true"
              >
                <span className="home-dossier__dot">{callout.id}</span>
                <span className="home-dossier__leader" />
              </span>
            ))}
          </div>

          <ol className="home-dossier__callouts">
            {dossier.callouts.map((callout, index) => (
              <li
                className={`home-dossier__callout home-dossier__callout--${callout.side}`}
                data-focused={focused === callout.id || undefined}
                style={calloutStyle(callout, index)}
                key={callout.id}
                onPointerEnter={() => setFocused(callout.id)}
                onPointerLeave={() => setFocused(null)}
              >
                <span className="home-dossier__numeral" aria-hidden="true">
                  {callout.id}
                </span>
                <span className="home-dossier__label">{callout.label}</span>
                <span className="home-dossier__detail">{callout.detail}</span>
              </li>
            ))}
          </ol>
        </div>

        <dl className="home-dossier__record" data-reveal="rise">
          <div>
            <dt>Collection</dt>
            <dd>{collection?.name}</dd>
          </div>
          <div>
            <dt>Materials</dt>
            <dd>{product.materials.join(' · ')}</dd>
          </div>
          <div>
            <dt>Provenance</dt>
            <dd>{product.provenance}</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>{formatPrice(product.price)}</dd>
          </div>
        </dl>
        <Link className="emporium-button emporium-button--ghost home-dossier__cta" to={paths.product(product.slug)}>
          Open the full record
        </Link>
      </div>
    </section>
  )
}

export default ProvenanceDossier
