import { useEffect, useRef, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router'
import ButtonLink from './ButtonLink.tsx'
import { paths } from '../app/paths.ts'
import { useCart } from '../cart/cartContext.ts'
import { getCollection, getFeaturedProducts, getProduct } from '../catalog/queries.ts'
import type { Product } from '../catalog/types.ts'
import { formatPrice } from '../lib/format.ts'
import Monogram from './Monogram.tsx'
import './bagDrawer.css'

function BagDrawer() {
  const { lines, itemCount, bagOpen, closeBag, removeLine } = useCart()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()

  const items = lines.map((line) => getProduct(line.productSlug)).filter((product): product is Product => !!product)
  const subtotal = items.reduce((total, product) => total + product.price, 0)
  const suggestions = getFeaturedProducts().slice(0, 3)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (bagOpen && !dialog.open) dialog.showModal()
    if (!bagOpen && dialog.open) dialog.close()
  }, [bagOpen])

  useEffect(() => {
    closeBag()
  }, [pathname, closeBag])

  return (
    <dialog
      className="bag"
      ref={dialogRef}
      aria-labelledby="bag-title"
      onClose={closeBag}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeBag()
      }}
    >
      <div className="bag__panel">
        <header className="bag__head">
          <div>
            <p className="emporium-label">
              {itemCount === 0 ? 'Set aside for you' : `${itemCount} ${itemCount === 1 ? 'lot' : 'lots'} reserved`}
            </p>
            <h2 className="bag__title" id="bag-title">
              Your bag
            </h2>
          </div>
          <button className="bag__close" type="button" onClick={closeBag} aria-label="Close bag">
            <span aria-hidden="true" />
          </button>
        </header>

        {items.length > 0 ? (
          <>
            <ul className="bag__lines">
              {items.map((product, index) => (
                <li className="bag-line" key={product.slug} style={{ '--i': index } as CSSProperties}>
                  <Link className="bag-line__plate" to={paths.product(product.slug)} tabIndex={-1} aria-hidden="true">
                    <img
                      src={product.images[0].smallSrc}
                      width={product.images[0].width}
                      height={product.images[0].height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="bag-line__body">
                    <p className="emporium-label">
                      Lot {product.lot}
                      <span className="bag-line__collection"> · {getCollection(product.collection)?.name}</span>
                    </p>
                    <h3 className="bag-line__name">
                      <Link to={paths.product(product.slug)}>{product.name}</Link>
                    </h3>
                    <p className="bag-line__summary">{product.summary}</p>
                    <div className="bag-line__foot">
                      <p className="bag-line__price">{formatPrice(product.price)}</p>
                      <button className="bag-line__remove" type="button" onClick={() => removeLine(product.slug)}>
                        Remove<span className="visually-hidden"> {product.name}</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="bag__foot">
              <dl className="bag__totals">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div>
                  <dt>House courier</dt>
                  <dd>Complimentary</dd>
                </div>
              </dl>
              <p className="bag__note">
                <Monogram className="bag__note-mark" />
                Each lot is held in your name for seven days, and leaves the house with its hallmark and register entry.
              </p>
              <ButtonLink className="bag__checkout" to={paths.checkout}>
                Proceed to checkout
              </ButtonLink>
              <div className="bag__links">
                <button className="bag__continue" type="button" onClick={closeBag}>
                  Continue browsing
                </button>
                <Link className="bag__continue" to={paths.cart}>
                  View full bag
                </Link>
              </div>
            </footer>
          </>
        ) : (
          <div className="bag__empty">
            <Monogram className="bag__empty-mark" />
            <p className="bag__empty-title">Nothing is set aside yet.</p>
            <p className="bag__empty-text">When you reserve a lot, it waits here in your name.</p>
            <ButtonLink variant="outline" to={paths.allProducts}>
              Browse the artefacts
            </ButtonLink>
            <div className="bag__suggest">
              <p className="emporium-label">Newly entered</p>
              <ul>
                {suggestions.map((product) => (
                  <li key={product.slug}>
                    <Link to={paths.product(product.slug)}>
                      <span className="bag__suggest-plate" aria-hidden="true">
                        <img src={product.images[0].smallSrc} alt="" loading="lazy" decoding="async" />
                      </span>
                      <span className="bag__suggest-name">{product.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}

export default BagDrawer
