import { Link } from 'react-router'
import { paths } from '../app/paths.ts'
import type { Product } from '../catalog/types.ts'
import { formatPrice } from '../lib/format.ts'
import ProductImage from './ProductImage.tsx'

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="emporium-card">
      <ProductImage
        image={product.images[0]}
        sizes="(min-width: 1280px) 384px, (min-width: 900px) 30vw, 46vw"
      />
      <div className="emporium-card__body">
        <p className="emporium-label">Lot {product.lot}</p>
        <h3 className="emporium-card__name">
          <Link className="emporium-card__link" to={paths.product(product.slug)}>
            {product.name}
          </Link>
        </h3>
        <p className="emporium-card__price">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}

export default ProductCard
