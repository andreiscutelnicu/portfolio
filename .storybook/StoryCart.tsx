import { useMemo, useState, type ReactNode } from 'react'
import { CartContext, type CartLine, type CartState } from '../src/emporium/cart/cartContext.ts'
import { countItems, withLine, withoutLine } from '../src/emporium/cart/cartLines.ts'

interface StoryCartProps {
  children: ReactNode
  slugs?: readonly string[]
  bagOpen?: boolean
  onOpenBag?: () => void
  onCloseBag?: () => void
}

const noop = () => {}

function StoryCart({ children, slugs = [], bagOpen = false, onOpenBag = noop, onCloseBag = noop }: StoryCartProps) {
  const [lines, setLines] = useState<readonly CartLine[]>(() =>
    slugs.reduce<readonly CartLine[]>((current, slug) => withLine(current, slug), []),
  )

  const cart = useMemo<CartState>(
    () => ({
      lines,
      itemCount: countItems(lines),
      hasLine: (slug) => lines.some((line) => line.productSlug === slug),
      addLine: (slug) => setLines((current) => withLine(current, slug)),
      removeLine: (slug) => setLines((current) => withoutLine(current, slug)),
      clearBag: () => setLines([]),
      bagOpen,
      openBag: onOpenBag,
      closeBag: onCloseBag,
    }),
    [lines, bagOpen, onOpenBag, onCloseBag],
  )

  return <CartContext value={cart}>{children}</CartContext>
}

export default StoryCart
