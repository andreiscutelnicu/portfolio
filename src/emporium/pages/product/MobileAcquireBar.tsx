import type { Product } from '../../catalog/types.ts'
import { formatPrice } from '../../lib/format.ts'
import AcquireActions from './AcquireActions.tsx'

function MobileAcquireBar({ product, visible }: { product: Product; visible: boolean }) {
  return (
    <div className={`product-bar${visible ? ' is-visible' : ''}`} inert={!visible}>
      <div className="product-bar__text">
        <p className="product-bar__name">{product.name}</p>
        <p className="product-bar__price">{formatPrice(product.price)}</p>
      </div>
      <AcquireActions product={product} compact />
    </div>
  )
}

export default MobileAcquireBar
