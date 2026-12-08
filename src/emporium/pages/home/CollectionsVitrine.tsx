import { useState } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import { collections } from '../../catalog/collections.ts'
import { getProduct, getProductsInCollection } from '../../catalog/queries.ts'
import type { CollectionSlug } from '../../catalog/types.ts'
import { revealDelay } from '../../lib/motion.ts'
import { collectionShowcase } from './homeContent.ts'

const entries = collections.flatMap((collection) => {
  const product = getProduct(collectionShowcase[collection.slug])
  if (!product) return []
  const count = getProductsInCollection(collection.slug).length
  return [{ collection, product, count: `${count} ${count === 1 ? 'lot' : 'lots'}` }]
})

function CollectionsVitrine() {
  const [active, setActive] = useState<CollectionSlug>(entries[0]?.collection.slug ?? 'arms')
  const shown = entries.find((entry) => entry.collection.slug === active) ?? entries[0]

  return (
    <section className="home-collections emporium-container" aria-labelledby="home-collections-title">
      <header className="home-collections__head">
        <p className="emporium-label" data-reveal="rise">
          The collections
        </p>
        <h2 className="home-collections__title" id="home-collections-title" data-reveal="rise" style={revealDelay(0.1)}>
          Four wings, one register.
        </h2>
      </header>

      <ul className="home-collections__list">
        {entries.map(({ collection, product, count }, index) => (
          <li key={collection.slug} data-reveal="rise" style={revealDelay(0.1 + index * 0.08)}>
            <Link
              className="home-collections__link"
              to={paths.collection(collection.slug)}
              data-active={collection.slug === active || undefined}
              onPointerEnter={() => setActive(collection.slug)}
              onFocus={() => setActive(collection.slug)}
            >
              <span className="home-collections__thumb" aria-hidden="true">
                <img
                  src={product.images[0].smallSrc}
                  alt=""
                  width={product.images[0].width}
                  height={product.images[0].height}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="home-collections__name">{collection.name}</span>
              <span className="home-collections__summary">{collection.summary}</span>
              <span className="home-collections__count">{count}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="home-collections__vitrine" aria-hidden="true">
        {entries.map(({ collection, product }) => (
          <img
            key={collection.slug}
            className="home-collections__object"
            data-active={collection.slug === active || undefined}
            src={product.images[0].src}
            srcSet={product.images[0].srcSet}
            sizes="(min-width: 900px) 30vw, 1px"
            width={product.images[0].width}
            height={product.images[0].height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ))}
        {shown && (
          <p className="home-collections__caption">
            <span className="emporium-label">Lot {shown.product.lot}</span> {shown.product.name}
          </p>
        )}
      </div>
    </section>
  )
}

export default CollectionsVitrine
