import { Link } from 'react-router'
import { paths } from '../app/paths.ts'
import { useCart } from '../cart/cartContext.ts'
import PageIntro from '../components/PageIntro.tsx'
import Placeholder from '../components/Placeholder.tsx'
import { useDocumentTitle } from '../lib/hooks.ts'

function CartPage() {
  const { itemCount } = useCart()
  useDocumentTitle('Your bag')

  return (
    <div className="emporium-container emporium-stack">
      <PageIntro eyebrow="Your bag" title={itemCount === 0 ? 'Your bag is empty' : 'Your bag'}>
        {itemCount === 0 && (
          <>
            <p>No artefacts have been set aside yet.</p>
            <Link className="emporium-button" to={paths.allProducts}>
              Browse the artefacts
            </Link>
          </>
        )}
      </PageIntro>
      <Placeholder title="Bag contents" note="Line items, quantities, totals in sovereigns and the route to acquisition." />
    </div>
  )
}

export default CartPage
