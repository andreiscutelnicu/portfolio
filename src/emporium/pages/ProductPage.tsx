import { Link, useParams } from 'react-router'
import { paths } from '../app/paths.ts'
import { getCollection, getProduct, getRelatedProducts } from '../catalog/queries.ts'
import Placeholder from '../components/Placeholder.tsx'
import ProductGrid from '../components/ProductGrid.tsx'
import ProductImage from '../components/ProductImage.tsx'
import type { Product } from '../catalog/types.ts'
import { formatPrice } from '../lib/format.ts'
import { useDocumentTitle } from '../lib/hooks.ts'
import NotFoundPage from './NotFoundPage.tsx'

function ProductView({ product }: { product: Product }) {
  useDocumentTitle(product.name)

  const collection = getCollection(product.collection)
  const related = getRelatedProducts(product)

  return (
    <div className="emporium-container emporium-stack">
      <div className="emporium-product-top">
        <nav className="emporium-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to={paths.allProducts}>All artefacts</Link>
            </li>
            {collection && (
              <li>
                <Link to={paths.collection(collection.slug)}>{collection.name}</Link>
              </li>
            )}
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="emporium-product">
          <div className="emporium-product__gallery">
            {product.images.map((image, index) => (
              <ProductImage
                key={image.src}
                image={image}
                sizes="(min-width: 900px) 55vw, 100vw"
                priority={index === 0}
              />
            ))}
          </div>

          <div className="emporium-product__details">
            <p className="emporium-label">Lot {product.lot}</p>
            <h1 className="emporium-product__name">{product.name}</h1>
            <p className="emporium-product__price">{formatPrice(product.price)}</p>
            <p className="emporium-product__summary">{product.summary}</p>
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <dl className="emporium-specs">
              <div>
                <dt>Materials</dt>
                <dd>{product.materials.join(' · ')}</dd>
              </div>
              <div>
                <dt>Provenance</dt>
                <dd>{product.provenance}</dd>
              </div>
            </dl>
            <Placeholder title="Acquire" note="Add to bag, request a viewing and the hallmark strip." />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="emporium-section" aria-labelledby="product-related">
          <h2 className="emporium-section__title" id="product-related">
            From the same collection
          </h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}

function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  return product ? <ProductView key={product.slug} product={product} /> : <NotFoundPage />
}

export default ProductPage
