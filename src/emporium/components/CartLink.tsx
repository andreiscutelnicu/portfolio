import { NavLink } from 'react-router'
import { paths } from '../app/paths.ts'
import { useCart } from '../cart/cartContext.ts'

function CartLink() {
  const { itemCount } = useCart()

  return (
    <NavLink
      className="emporium-cart-link"
      to={paths.cart}
      aria-label={`Bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M5 8h14l-1.2 12.5H6.2L5 8Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M9 10V6.5a3 3 0 0 1 6 0V10" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span className="emporium-cart-link__count" aria-hidden="true">
        {itemCount}
      </span>
    </NavLink>
  )
}

export default CartLink
