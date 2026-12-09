import { createContext, use } from 'react'

export interface CartLine {
  productSlug: string
  quantity: number
}

export interface CartState {
  lines: readonly CartLine[]
  itemCount: number
  hasLine: (productSlug: string) => boolean
  addLine: (productSlug: string) => void
  removeLine: (productSlug: string) => void
  clearBag: () => void
  bagOpen: boolean
  openBag: () => void
  closeBag: () => void
}

export const CART_STORAGE_KEY = 'emporium-bag'

export const CartContext = createContext<CartState | null>(null)

export function useCart(): CartState {
  const cart = use(CartContext)
  if (!cart) throw new Error('useCart must be used inside <CartProvider>')
  return cart
}

export function readStoredLines(): readonly CartLine[] {
  try {
    const stored = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) ?? '[]') as unknown
    if (!Array.isArray(stored)) return []
    return stored.filter(
      (line): line is CartLine => typeof line?.productSlug === 'string' && typeof line?.quantity === 'number',
    )
  } catch {
    return []
  }
}
