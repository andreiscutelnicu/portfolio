import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CART_STORAGE_KEY, CartContext, readStoredLines, type CartLine, type CartState } from './cartContext.ts'

function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<readonly CartLine[]>(readStoredLines)
  const [bagOpen, setBagOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* empty */
    }
  }, [lines])

  const addLine = useCallback((productSlug: string) => {
    setLines((current) =>
      current.some((line) => line.productSlug === productSlug) ? current : [...current, { productSlug, quantity: 1 }],
    )
  }, [])

  const removeLine = useCallback((productSlug: string) => {
    setLines((current) => current.filter((line) => line.productSlug !== productSlug))
  }, [])

  const clearBag = useCallback(() => setLines([]), [])

  const openBag = useCallback(() => setBagOpen(true), [])
  const closeBag = useCallback(() => setBagOpen(false), [])

  const value = useMemo<CartState>(
    () => ({
      lines,
      itemCount: lines.reduce((total, line) => total + line.quantity, 0),
      hasLine: (productSlug) => lines.some((line) => line.productSlug === productSlug),
      addLine,
      removeLine,
      clearBag,
      bagOpen,
      openBag,
      closeBag,
    }),
    [lines, addLine, removeLine, clearBag, bagOpen, openBag, closeBag],
  )

  return <CartContext value={value}>{children}</CartContext>
}

export default CartProvider
