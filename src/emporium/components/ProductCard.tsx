import { useRef, type CSSProperties } from 'react'
import { Link, useMatch, useViewTransitionState } from 'react-router'
import { paths } from '../app/paths.ts'
import { getCollection } from '../catalog/queries.ts'
import type { Product } from '../catalog/types.ts'
import { formatPrice } from '../lib/format.ts'
import ProductImage from './ProductImage.tsx'

interface ProductCardProps {
  product: Product
  variant?: 'standard' | 'feature' | 'showcase'
  sizes?: string
}

function ProductCard({
  product,
  variant = 'standard',
  sizes = '(min-width: 1280px) 384px, (min-width: 900px) 30vw, 46vw',
}: ProductCardProps) {
  const [image, alternate] = product.images
  const collection = getCollection(product.collection)
  const media = useRef<HTMLDivElement>(null)
  const isTransitioning = useViewTransitionState(paths.product(product.slug))
  const onProductPage = useMatch(paths.product(':slug')) !== null
  const name = `lot-${product.slug}`

  return (
    <article className={`emporium-card emporium-card--${variant}`}>
      <div
        className="emporium-card__media"
        ref={media}
        style={{ viewTransitionName: isTransitioning && !onProductPage ? name : undefined } as CSSProperties}
      >
        <ProductImage image={image} sizes={sizes} />
        {alternate && (
          <img
            className="emporium-card__alternate"
            src={alternate.smallSrc}
            srcSet={alternate.srcSet}
            sizes={sizes}
            width={alternate.width}
            height={alternate.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
        <span className="emporium-card__frame" aria-hidden="true" />
      </div>
      <div className="emporium-card__body">
        <p className="emporium-label">
          Lot {product.lot}
          {collection && <span className="emporium-card__collection"> · {collection.name}</span>}
        </p>
        <h3 className="emporium-card__name">
          <Link
            className="emporium-card__link"
            to={paths.product(product.slug)}
            viewTransition
            onClick={() => media.current?.style.setProperty('view-transition-name', name)}
          >
            {product.name}
          </Link>
        </h3>
        {variant !== 'standard' && <p className="emporium-card__summary">{product.summary}</p>}
        {variant === 'showcase' && (
          <dl className="emporium-card__details">
            <div>
              <dt>Materials</dt>
              <dd>{product.materials.join(', ')}</dd>
            </div>
            <div>
              <dt>Provenance</dt>
              <dd>{product.provenance}</dd>
            </div>
          </dl>
        )}
        <p className="emporium-card__footer">
          <span className="emporium-card__price">{formatPrice(product.price)}</span>
          <span className="emporium-card__cta" aria-hidden="true">
            View the lot <span className="emporium-card__arrow">→</span>
          </span>
        </p>
      </div>
    </article>
  )
}

export default ProductCard
