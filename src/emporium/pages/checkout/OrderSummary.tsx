import type { Product } from '../../catalog/types.ts'
import Monogram from '../../components/Monogram.tsx'
import { formatPrice } from '../../lib/format.ts'

function OrderSummary({ items }: { items: readonly Product[] }) {
  const subtotal = items.reduce((total, product) => total + product.price, 0)

  return (
    <section className="checkout-summary" aria-labelledby="checkout-summary-title">
      <div className="checkout-summary__head">
        <Monogram className="checkout-summary__mark" />
        <h2 className="checkout-summary__title" id="checkout-summary-title">
          Your acquisition
        </h2>
      </div>
      <ul className="checkout-summary__lots">
        {items.map((product) => (
          <li key={product.slug}>
            <span className="checkout-summary__plate" aria-hidden="true">
              <img src={product.images[0].smallSrc} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="checkout-summary__lot">
              <span className="emporium-label">Lot {product.lot}</span>
              <span className="checkout-summary__name">{product.name}</span>
            </span>
            <span className="checkout-summary__price">{formatPrice(product.price)}</span>
          </li>
        ))}
      </ul>
      <dl className="checkout-summary__totals">
        <div>
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div>
          <dt>House courier</dt>
          <dd>Complimentary</dd>
        </div>
        <div className="checkout-summary__total">
          <dt>To settle</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
      </dl>
    </section>
  )
}

export default OrderSummary
