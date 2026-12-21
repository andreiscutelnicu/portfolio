import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import ButtonLink from '../components/ButtonLink.tsx'
import { paths } from '../app/paths.ts'
import { useCart } from '../cart/cartContext.ts'
import { products } from '../catalog/products.ts'
import { getCollection, getProduct } from '../catalog/queries.ts'
import type { Product } from '../catalog/types.ts'
import Monogram from '../components/Monogram.tsx'
import ProductGrid from '../components/ProductGrid.tsx'
import { formatPrice } from '../lib/format.ts'
import { useDocumentTitle } from '../lib/hooks.ts'
import './bag/bagPage.css'

function CartPage() {
  useDocumentTitle('Your bag')
  const { lines, removeLine } = useCart()
  const [announcement, setAnnouncement] = useState('')

  const items = lines.map((line) => getProduct(line.productSlug)).filter((product): product is Product => !!product)
  const subtotal = items.reduce((total, product) => total + product.price, 0)
  const suggestions = products
    .filter((product) => !items.includes(product))
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3)

  function remove(product: Product) {
    removeLine(product.slug)
    setAnnouncement(`${product.name} returned to the house.`)
  }

  return (
    <div className="bag-page emporium-container">
      <p className="visually-hidden" role="status">
        {announcement}
      </p>

      {items.length === 0 ? (
        <header className="bag-page__empty">
          <Monogram className="bag-page__empty-mark" />
          <p className="emporium-label">Set aside for you</p>
          <h1 className="bag-page__title">Nothing is set aside yet.</h1>
          <p className="bag-page__lede">When you reserve a lot, the house holds it here in your name for seven days.</p>
          <ButtonLink to={paths.allProducts} viewTransition>
            Browse the artefacts
          </ButtonLink>
        </header>
      ) : (
        <>
          <header className="bag-page__head">
            <p className="emporium-label">Set aside for you</p>
            <h1 className="bag-page__title">Your bag</h1>
            <p className="bag-page__lede">
              {items.length} {items.length === 1 ? 'lot is' : 'lots are'} held in your name for seven days.
            </p>
          </header>

          <div className="bag-page__layout">
            <ul className="bag-page__lines" aria-label="Lots in your bag">
              {items.map((product, index) => {
                const collection = getCollection(product.collection)
                return (
                  <li className="bag-page-line" key={product.slug} style={{ '--i': index } as CSSProperties}>
                    <Link
                      className="bag-page-line__plate"
                      to={paths.product(product.slug)}
                      viewTransition
                      tabIndex={-1}
                      aria-hidden="true"
                      style={{ viewTransitionName: `lot-${product.slug}` }}
                    >
                      <img
                        src={product.images[0].smallSrc}
                        srcSet={product.images[0].srcSet}
                        sizes="(min-width: 56.25em) 12rem, 30vw"
                        width={product.images[0].width}
                        height={product.images[0].height}
                        alt=""
                        decoding="async"
                      />
                    </Link>
                    <div className="bag-page-line__body">
                      <p className="emporium-label">
                        Lot {product.lot}
                        {collection && <span className="bag-page-line__room"> · {collection.room.name}</span>}
                      </p>
                      <h2 className="bag-page-line__name">
                        <Link to={paths.product(product.slug)} viewTransition>
                          {product.name}
                        </Link>
                      </h2>
                      <p className="bag-page-line__summary">{product.summary}</p>
                      <p className="bag-page-line__materials">{product.materials.join(' · ')}</p>
                    </div>
                    <div className="bag-page-line__side">
                      <p className="bag-page-line__price">{formatPrice(product.price)}</p>
                      <button className="bag-page-line__remove" type="button" onClick={() => remove(product)}>
                        Remove<span className="visually-hidden"> {product.name}</span>
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>

            <section className="bag-page-summary" aria-labelledby="bag-page-summary-title">
              <h2 className="bag-page-summary__title" id="bag-page-summary-title">
                Summary
              </h2>
              <dl className="bag-page-summary__totals">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div>
                  <dt>House courier</dt>
                  <dd>Complimentary</dd>
                </div>
                <div className="bag-page-summary__total">
                  <dt>To settle</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
              </dl>
              <p className="bag-page-summary__note">
                <Monogram className="bag-page-summary__mark" />
                Each lot leaves the house with its hallmark, its register entry and a case made for it alone.
              </p>
              <ButtonLink className="bag-page-summary__checkout" to={paths.checkout} viewTransition>
                Proceed to checkout
              </ButtonLink>
              <Link className="bag-page-summary__continue" to={paths.allProducts} viewTransition>
                Continue browsing
              </Link>
            </section>
          </div>
        </>
      )}

      {suggestions.length > 0 && (
        <section className="bag-page__suggest" aria-labelledby="bag-page-suggest-title">
          <header>
            <p className="emporium-label">{items.length === 0 ? 'Newly entered' : 'Elsewhere in the house'}</p>
            <h2 className="bag-page__suggest-title" id="bag-page-suggest-title">
              You may also be shown.
            </h2>
          </header>
          <ProductGrid products={suggestions} />
        </section>
      )}
    </div>
  )
}

export default CartPage
