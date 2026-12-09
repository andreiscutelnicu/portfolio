import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { promises } from '../app/houseContent.ts'
import { paths } from '../app/paths.ts'
import { getCollection, getOnwardProducts, getProduct, getRelatedProducts } from '../catalog/queries.ts'
import type { Product } from '../catalog/types.ts'
import ProductGrid from '../components/ProductGrid.tsx'
import { formatPrice } from '../lib/format.ts'
import { useDocumentTitle } from '../lib/hooks.ts'
import { useReveal } from '../lib/motion.ts'
import NotFoundPage from './NotFoundPage.tsx'
import AcquireActions from './product/AcquireActions.tsx'
import MobileAcquireBar from './product/MobileAcquireBar.tsx'
import ProductGallery from './product/ProductGallery.tsx'
import ProductHallmark from './product/ProductHallmark.tsx'
import RegisterEntry from './product/RegisterEntry.tsx'
import './product/product.css'

function ProductView({ product }: { product: Product }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const [actionsOutOfView, setActionsOutOfView] = useState(false)
  useDocumentTitle(product.name)
  useReveal(rootRef)

  useEffect(() => {
    const node = actionsRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setActionsOutOfView(!entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const collection = getCollection(product.collection)
  const related = getRelatedProducts(product)
  const onward = related.length > 0 ? related : getOnwardProducts(product)

  return (
    <div className="product emporium-container" ref={rootRef}>
      <nav className="emporium-breadcrumb product__breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link to={paths.allProducts} viewTransition>
              All artefacts
            </Link>
          </li>
          {collection && (
            <li>
              <Link to={paths.collection(collection.slug)} viewTransition>
                {collection.name}
              </Link>
            </li>
          )}
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="product__top">
        <ProductGallery product={product} />

        <div className="product-details">
          <ProductHallmark lot={product.lot} />
          {collection && (
            <p className="emporium-label product-details__room">
              {collection.name}
              <span aria-hidden="true"> · </span>
              <Link to={paths.collection(collection.slug)}>{collection.room.name}</Link>
            </p>
          )}
          <h1 className="product-details__name">{product.name}</h1>
          <p className="product-details__summary">{product.summary}</p>
          <div className="product-details__price-row">
            <p className="product-details__price">{formatPrice(product.price)}</p>
            <p className="product-details__unique">One of one</p>
          </div>
          <div ref={actionsRef}>
            <AcquireActions product={product} />
          </div>
          <ul className="product-details__promises">
            {promises.map((promise) => (
              <li key={promise.title}>
                <span className="product-details__diamond" aria-hidden="true" />
                <span>
                  <strong>{promise.title}.</strong> {promise.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <RegisterEntry product={product} collection={collection} />

      <section className="product-onward" aria-labelledby="product-onward-title">
        <header className="product-onward__head" data-reveal="lift">
          <div>
            <p className="emporium-label">{related.length > 0 ? 'From the same room' : 'Elsewhere in the house'}</p>
            <h2 className="product-onward__title" id="product-onward-title">
              {related.length > 0 ? `More from ${collection?.room.name ?? 'this room'}.` : 'You may also be shown.'}
            </h2>
          </div>
          <Link className="product-onward__link" to={collection && related.length > 0 ? paths.collection(collection.slug) : paths.allProducts}>
            {related.length > 0 && collection ? `Enter ${collection.room.name}` : 'All artefacts'} <span aria-hidden="true">→</span>
          </Link>
        </header>
        <ProductGrid products={onward} />
      </section>

      <MobileAcquireBar product={product} visible={actionsOutOfView} />
    </div>
  )
}

function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  return product ? <ProductView key={product.slug} product={product} /> : <NotFoundPage />
}

export default ProductPage
