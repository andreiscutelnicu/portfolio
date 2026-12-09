import type { Product, SortKey } from '../../catalog/types.ts'
import ProductCard from '../../components/ProductCard.tsx'
import { revealDelay } from '../../lib/motion.ts'

const featureSizes = '(min-width: 56.25em) 56vw, 100vw'

function LotGrid({ products, sort }: { products: readonly Product[]; sort: SortKey }) {
  const layout =
    products.length >= 4 ? (sort === 'featured' ? 'editorial' : 'grid') : products.length === 1 ? 'single' : 'pair'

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
    </ul>
  )
}

export default LotGrid
