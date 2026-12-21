import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import Button from '../components/Button.tsx'
import ButtonLink from '../components/ButtonLink.tsx'
import { paths } from '../app/paths.ts'
import { useCart } from '../cart/cartContext.ts'
import { getProduct } from '../catalog/queries.ts'
import type { Product } from '../catalog/types.ts'
import Monogram from '../components/Monogram.tsx'
import { useDocumentTitle } from '../lib/hooks.ts'
import CheckoutSteps from './checkout/CheckoutSteps.tsx'
import { ErrorSummary } from './checkout/Fields.tsx'
import OrderSummary from './checkout/OrderSummary.tsx'
import { DeliveryStep, KeeperStep, SettlementStep } from './checkout/Steps.tsx'
import {
  firstIncompleteStep,
  placeOrder,
  steps,
  toStep,
  useCheckoutDraft,
  validate,
  type CheckoutErrors,
  type StepKey,
} from './checkout/checkoutState.ts'
import './checkout/checkout.css'

const stepCopy: Record<StepKey, { title: string; action: string }> = {
  keeper: { title: 'Who will keep these lots?', action: 'Continue to delivery' },
  delivery: { title: 'How should they reach you?', action: 'Continue to settlement' },
  settlement: { title: 'How will you settle?', action: 'Strike the hallmark' },
}

function CheckoutPage() {
  useDocumentTitle('Checkout')
  const { lines } = useCart()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [draft, update] = useCheckoutDraft()
  const [errors, setErrors] = useState<CheckoutErrors>({})
  const summaryRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const items = lines.map((line) => getProduct(line.productSlug)).filter((product): product is Product => !!product)
  const step = firstIncompleteStep(draft, toStep(params.get('step')))
  const index = steps.findIndex((entry) => entry.key === step)
  const shownStep = useRef(step)

  useEffect(() => {
    if (shownStep.current === step) return
    shownStep.current = step
    headingRef.current?.focus()
  }, [step])

  function goTo(next: StepKey) {
    setErrors({})
    setParams(next === 'keeper' ? {} : { step: next })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate(step, draft)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    if (step !== 'settlement') {
      goTo(steps[index + 1].key)
      return
    }
    placeOrder(draft, items, new Date())
    navigate(paths.checkoutConfirmed, { viewTransition: true })
  }

  if (items.length === 0) {
    return (
      <div className="checkout checkout--empty emporium-container">
        <Monogram className="checkout__empty-mark" />
        <p className="emporium-label">Acquisition</p>
        <h1 className="checkout__title">Your bag is empty.</h1>
        <p className="checkout__lede">Reserve a lot first, and the house will prepare its papers here.</p>
        <ButtonLink to={paths.allProducts}>
          Browse the artefacts
        </ButtonLink>
      </div>
    )
  }

  return (
    <div className="checkout emporium-container">
      <header className="checkout__head">
        <p className="emporium-label">Acquisition</p>
        <h1 className="checkout__title">Checkout</h1>
      </header>

      <CheckoutSteps
        current={step}
        reachable={(key) => firstIncompleteStep(draft, key) === key}
        onSelect={goTo}
      />

      <div className="checkout__layout">
        <form className="checkout-form" noValidate onSubmit={submit} key={step}>
          <h2 className="checkout-form__title" ref={headingRef} tabIndex={-1}>
            <span className="checkout-form__numeral" aria-hidden="true">
              {steps[index].numeral}
            </span>
            {stepCopy[step].title}
          </h2>
          <ErrorSummary errors={errors} summaryRef={summaryRef} />
          {step === 'keeper' && <KeeperStep draft={draft} update={update} errors={errors} />}
          {step === 'delivery' && <DeliveryStep draft={draft} update={update} errors={errors} />}
          {step === 'settlement' && <SettlementStep draft={draft} update={update} errors={errors} />}
          <div className="checkout-form__actions">
            {index > 0 && (
              <button className="checkout-form__back" type="button" onClick={() => goTo(steps[index - 1].key)}>
                <span aria-hidden="true">←</span> Back
              </button>
            )}
            <Button className="checkout-form__next" type="submit">
              {stepCopy[step].action}
            </Button>
          </div>
        </form>
        <OrderSummary items={items} />
      </div>
    </div>
  )
}

export default CheckoutPage
