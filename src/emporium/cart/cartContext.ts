import { createContext, use } from 'react'
import { parseStoredLines, type CartLine } from './cartLines.ts'

export type { CartLine }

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
    return parseStoredLines(window.localStorage.getItem(CART_STORAGE_KEY))
  } catch {
    return []
  }
}
