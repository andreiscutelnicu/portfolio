import { useCart } from '../cart/cartContext.ts'

function CartLink() {
  const { itemCount, bagOpen, openBag } = useCart()

  return (
    <button
      className="emporium-cart-link"
      type="button"
      aria-haspopup="dialog"
      aria-expanded={bagOpen}
      aria-label={`Bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
      onClick={openBag}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M5 8h14l-1.2 12.5H6.2L5 8Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M9 10V6.5a3 3 0 0 1 6 0V10" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span className="emporium-cart-link__count" key={itemCount} aria-hidden="true">
        {itemCount}
      </span>
    </button>
  )
}

export default CartLink
