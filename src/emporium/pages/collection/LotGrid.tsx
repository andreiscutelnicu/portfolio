import type { Product, SortKey } from '../../catalog/types.ts'
import Monogram from '../../components/Monogram.tsx'
import ProductCard from '../../components/ProductCard.tsx'
import { revealDelay } from '../../lib/motion.ts'

const featureSizes = '(min-width: 56.25em) 56vw, 100vw'

function LotGrid({ products, sort }: { products: readonly Product[]; sort: SortKey }) {
  const layout =
    products.length >= 4 ? (sort === 'featured' ? 'editorial' : 'grid') : products.length === 1 ? 'single' : 'pair'
  const cells = layout === 'editorial' ? products.length + 3 : products.length
  const spare = layout === 'single' || layout === 'pair' ? 0 : (3 - (cells % 3)) % 3

  return (
    <ul className={`collection-lots collection-lots--${layout}`}>
      {products.map((product, index) => {
        const feature = layout === 'single' || layout === 'pair' || (layout === 'editorial' && index === 0)
        return (
          <li key={product.slug} data-reveal="lift" style={revealDelay((index % 3) * 0.09)}>
            <ProductCard
              product={product}
              variant={layout === 'single' ? 'showcase' : feature ? 'feature' : 'standard'}
              sizes={feature ? featureSizes : undefined}
            />
          </li>
        )
      })}
      {spare > 0 && (
        <li className={`collection-interlude collection-interlude--${spare}`} data-reveal="lift">
          <Monogram className="collection-interlude__mark" />
          <p className="collection-interlude__quote">
            Every lot in this register spent a full season under the loupe before it was shown.
          </p>
          <p className="emporium-label">The assay room</p>
        </li>
      )}
    </ul>
  )
}

export default LotGrid
