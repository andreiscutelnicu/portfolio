import PageIntro from '../components/PageIntro.tsx'
import Placeholder from '../components/Placeholder.tsx'
import { useDocumentTitle } from '../lib/hooks.ts'

function CheckoutPage() {
  useDocumentTitle('Checkout')

  return (
    <div className="emporium-container emporium-stack">
      <PageIntro eyebrow="Acquisition" title="Checkout">
        <p>Your lots are reserved while the house prepares their papers.</p>
      </PageIntro>
      <Placeholder title="Acquisition" note="Keeper details, courier arrangements and settlement in sovereigns." />
    </div>
  )
}

export default CheckoutPage
