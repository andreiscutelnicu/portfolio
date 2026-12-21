import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import ButtonLink from '../components/ButtonLink.tsx'
import { HOUSE_DATE_LETTER } from '../app/config.ts'
import { paths } from '../app/paths.ts'
import { useCart } from '../cart/cartContext.ts'
import Monogram from '../components/Monogram.tsx'
import { formatPrice } from '../lib/format.ts'
import { useDocumentTitle } from '../lib/hooks.ts'
import { readPlacedOrder } from './checkout/checkoutState.ts'
import './checkout/checkout.css'

const longDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

function ConfirmationPage() {
  useDocumentTitle('Acquisition confirmed')
  const [order] = useState(readPlacedOrder)
  const { clearBag } = useCart()

  useEffect(() => {
    if (order) clearBag()
  }, [order, clearBag])

  if (!order) {
    return (
      <div className="checkout checkout--empty emporium-container">
        <Monogram className="checkout__empty-mark" />
        <p className="emporium-label">Acquisition</p>
        <h1 className="checkout__title">No acquisition on record.</h1>
        <p className="checkout__lede">The register has nothing to confirm in this visit.</p>
        <ButtonLink to={paths.allProducts}>
          Browse the artefacts
        </ButtonLink>
      </div>
    )
  }

  const firstName = order.name.split(' ')[0]

  return (
    <div className="confirmed emporium-container">
      <header className="confirmed__head">
        <p className="emporium-label">Acquisition confirmed</p>
        <h1 className="confirmed__title">The house thanks you, {firstName}.</h1>
        <p className="confirmed__lede">
          Your lots have been struck with the hallmark and entered in the register. A copy of this certificate travels
          with them.
        </p>
      </header>

      <article className="certificate" aria-labelledby="certificate-title">
        <div className="certificate__inner">
          <Monogram className="certificate__seal" />
          <p className="certificate__eyebrow">EMPORIUM · The register of the house</p>
          <h2 className="certificate__title" id="certificate-title">
            Certificate of acquisition
          </h2>
          <p className="certificate__intro">
            Entered on {longDate.format(new Date(order.placedAt))} in the name of <strong>{order.name}</strong>.
          </p>

          <table className="certificate__lots">
            <caption className="visually-hidden">Lots acquired</caption>
            <thead>
              <tr>
                <th scope="col">Lot</th>
                <th scope="col">Artefact</th>
                <th scope="col">Price</th>
              </tr>
            </thead>
            <tbody>
              {order.lots.map((lot) => (
                <tr key={lot.slug}>
                  <td>{lot.lot}</td>
                  <th scope="row">
                    <Link to={paths.product(lot.slug)}>{lot.name}</Link>
                  </th>
                  <td>{formatPrice(lot.price)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>
                  Settled by {order.settlement.toLowerCase()}
                </th>
                <td>{formatPrice(order.total)}</td>
              </tr>
            </tfoot>
          </table>

          <dl className="certificate__facts">
            <div>
              <dt>Reference</dt>
              <dd>{order.reference}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{order.delivery}</dd>
            </div>
            <div>
              <dt>Date letter</dt>
              <dd>{HOUSE_DATE_LETTER}</dd>
            </div>
          </dl>

          <p className="certificate__hallmark" role="img" aria-label={`Hallmark struck: monogram, reference ${order.reference}, date letter ${HOUSE_DATE_LETTER}`}>
            <span className="certificate__cartouche" aria-hidden="true">
              <Monogram className="certificate__cartouche-mark" />
            </span>
            <span className="certificate__cartouche" aria-hidden="true">
              {order.reference.replace('K-', '')}
            </span>
            <span className="certificate__cartouche" aria-hidden="true">
              {HOUSE_DATE_LETTER}
            </span>
          </p>
        </div>
      </article>

      <section className="confirmed__next" aria-labelledby="confirmed-next-title">
        <h2 className="visually-hidden" id="confirmed-next-title">
          What happens next
        </h2>
        <ol>
          <li>
            <span aria-hidden="true">I</span>
            <p>
              The house writes to <strong>{order.email}</strong> within the day, with the courier’s name and seal.
            </p>
          </li>
          <li>
            <span aria-hidden="true">II</span>
            <p>Each lot is packed in a case made for it and nothing else, with its register entry.</p>
          </li>
          <li>
            <span aria-hidden="true">III</span>
            <p>{order.delivery}.</p>
          </li>
        </ol>
        <ButtonLink variant="outline" to={paths.allProducts}>
          Return to the house
        </ButtonLink>
      </section>
    </div>
  )
}

export default ConfirmationPage
