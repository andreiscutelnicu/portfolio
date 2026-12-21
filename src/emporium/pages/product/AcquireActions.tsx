import Button from '../../components/Button.tsx'
import ButtonLink from '../../components/ButtonLink.tsx'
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
        <Button className="product-actions__primary is-reserved" onClick={openBag}>
          <span className="product-actions__tick" aria-hidden="true" />
          {compact ? 'In your bag' : 'Reserved · View your bag'}
        </Button>
      ) : (
        <Button
          className="product-actions__primary"
          onClick={() => {
            addLine(product.slug)
            openBag()
          }}
        >
          Add to bag
        </Button>
      )}
      {!compact && (
        <ButtonLink variant="outline" to={{ pathname: paths.home, hash: '#private-viewings' }}>
          Request a private viewing
        </ButtonLink>
      )}
    </div>
  )
}

export default AcquireActions
