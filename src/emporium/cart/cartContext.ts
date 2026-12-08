import { createContext, use } from 'react'

export interface CartLine {
  productSlug: string
  quantity: number
}

export interface CartState {
  lines: readonly CartLine[]
  itemCount: number
}

export const CartContext = createContext<CartState | null>(null)

export function useCart(): CartState {
  const cart = use(CartContext)
  if (!cart) throw new Error('useCart must be used inside <CartProvider>')
  return cart
}
