import { steps, type StepKey } from './checkoutState.ts'

interface CheckoutStepsProps {
  current: StepKey
  reachable: (step: StepKey) => boolean
  onSelect: (step: StepKey) => void
}

function CheckoutSteps({ current, reachable, onSelect }: CheckoutStepsProps) {
  const currentIndex = steps.findIndex((step) => step.key === current)

  return (
    <nav className="checkout-steps" aria-label="Checkout steps">
      <ol>
        {steps.map((step, index) => {
          const state = index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'next'
          const content = (
            <>
              <span className="checkout-steps__numeral" aria-hidden="true">
                {step.numeral}
              </span>
              <span className="checkout-steps__label">{step.label}</span>
              {state === 'done' && <span className="visually-hidden"> (complete)</span>}
            </>
          )
          return (
            <li key={step.key} className={`checkout-steps__step is-${state}`} aria-current={state === 'current' ? 'step' : undefined}>
              {state === 'done' && reachable(step.key) ? (
                <button type="button" onClick={() => onSelect(step.key)}>
                  {content}
                </button>
              ) : (
                <span className="checkout-steps__static">{content}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default CheckoutSteps
