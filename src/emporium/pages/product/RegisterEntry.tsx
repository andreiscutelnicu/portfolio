import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { HOUSE_DATE_LETTER } from '../../app/config.ts'
import { paths } from '../../app/paths.ts'
import type { Collection, Product } from '../../catalog/types.ts'
import Monogram from '../../components/Monogram.tsx'
import { formatPrice } from '../../lib/format.ts'

function RegisterEntry({ product, collection }: { product: Product; collection?: Collection }) {
  return (
    <section className="product-entry" aria-labelledby="product-entry-title">
      <div className="product-entry__story" data-reveal="lift">
        <p className="emporium-label">From the register</p>
        <h2 className="product-entry__title" id="product-entry-title">
          What the house has recorded.
        </h2>
        <div className="product-entry__prose">
          {product.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <section className="product-ledger" aria-label={`Register entry ${product.lot}`} data-reveal="lift" style={{ '--emporium-delay': '0.12s' } as CSSProperties}>
        <Monogram className="product-ledger__seal" />
        <p className="product-ledger__heading">Entry {product.lot}</p>
        <dl className="product-ledger__rows">
          {collection && (
            <div>
              <dt>Kept in</dt>
              <dd>
                <Link to={paths.collection(collection.slug)}>{collection.room.name}</Link>
                <span className="product-ledger__aside">{collection.room.wing}</span>
              </dd>
            </div>
          )}
          <div>
            <dt>Materials</dt>
            <dd>
              <ul>
                {product.materials.map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Provenance</dt>
            <dd>{product.provenance}</dd>
          </div>
          <div>
            <dt>Date letter</dt>
            <dd>{HOUSE_DATE_LETTER}</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>{formatPrice(product.price)}</dd>
          </div>
        </dl>
      </section>
    </section>
  )
}

export default RegisterEntry
