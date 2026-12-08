import { useMemo, useState, type ReactNode } from 'react'
import { CartContext, type CartLine, type CartState } from './cartContext.ts'

function CartProvider({ children }: { children: ReactNode }) {
  const [lines] = useState<readonly CartLine[]>([])

  const value = useMemo<CartState>(
    () => ({
      lines,
      itemCount: lines.reduce((total, line) => total + line.quantity, 0),
    }),
    [lines],
  )

  return <CartContext value={value}>{children}</CartContext>
}

export default CartProvider
