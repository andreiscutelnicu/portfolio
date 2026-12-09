import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import { useCart } from '../../cart/cartContext.ts'
import type { Product } from '../../catalog/types.ts'

interface AcquireActionsProps {
  product: Product
  compact?: boolean
}

function AcquireActions({ product, compact = false }: AcquireActionsProps) {
  const { hasLine, addLine, openBag } = useCart()
  const inBag = hasLine(product.slug)

  return (
    <div className={`product-actions${compact ? ' product-actions--compact' : ''}`}>
      {inBag ? (
        <button className="emporium-button product-actions__primary is-reserved" type="button" onClick={openBag}>
          <span className="product-actions__tick" aria-hidden="true" />
          {compact ? 'In your bag' : 'Reserved · View your bag'}
        </button>
      ) : (
        <button
          className="emporium-button product-actions__primary"
          type="button"
          onClick={() => {
            addLine(product.slug)
            openBag()
          }}
        >
          Add to bag
        </button>
      )}
      {!compact && (
        <Link className="emporium-button emporium-button--ghost" to={{ pathname: paths.home, hash: '#private-viewings' }}>
          Request a private viewing
        </Link>
      )}
    </div>
  )
}

export default AcquireActions
