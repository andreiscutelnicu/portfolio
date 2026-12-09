import { useState } from 'react'
import { Choice, ChoiceGroup, TextField } from './Fields.tsx'
import { collectionSlots, settlements, upcomingDates, type CheckoutDraft, type CheckoutErrors } from './checkoutState.ts'

interface StepProps {
  draft: CheckoutDraft
  update: (patch: Partial<CheckoutDraft>) => void
  errors: CheckoutErrors
}

export function KeeperStep({ draft, update, errors }: StepProps) {
  return (
    <div className="checkout-fields">
      <TextField name="name" label="Full name" autoComplete="name" value={draft.name} error={errors.name} onChange={(name) => update({ name })} wide />
      <TextField name="email" label="Email" type="email" autoComplete="email" value={draft.email} error={errors.email} onChange={(email) => update({ email })} wide />
      <p className="checkout-aside">The lots are entered in the register under this name. The house writes only about this acquisition.</p>
    </div>
  )
}

export function DeliveryStep({ draft, update, errors }: StepProps) {
  const [dates] = useState(() => upcomingDates(new Date(), 10))

  return (
    <div className="checkout-fields">
      <ChoiceGroup legend="Method" name="method">
        <Choice name="method" value="courier" checked={draft.method === 'courier'} label="House courier" detail="Carried by hand, in cases made for each object. Complimentary." onSelect={() => update({ method: 'courier' })} />
        <Choice name="method" value="collect" checked={draft.method === 'collect'} label="Collect from the Grand Hall" detail="Shown to you once more before they leave the house." onSelect={() => update({ method: 'collect' })} />
      </ChoiceGroup>

      {draft.method === 'courier' ? (
        <>
          <TextField name="address" label="Address" autoComplete="street-address" value={draft.address} error={errors.address} onChange={(address) => update({ address })} wide />
          <TextField name="city" label="Town or city" autoComplete="address-level2" value={draft.city} error={errors.city} onChange={(city) => update({ city })} />
          <TextField name="postcode" label="Postcode" autoComplete="postal-code" value={draft.postcode} onChange={(postcode) => update({ postcode })} optional />
          <TextField name="realm" label="Country or realm" autoComplete="country-name" value={draft.realm} error={errors.realm} onChange={(realm) => update({ realm })} wide />
          <div className={`checkout-field checkout-field--wide${errors.date ? ' has-error' : ''}`}>
            <label htmlFor="date">Day of delivery</label>
            <select
              id="date"
              value={draft.date}
              aria-invalid={errors.date ? true : undefined}
              aria-describedby={errors.date ? 'date-error' : undefined}
              onChange={(event) => update({ date: event.target.value })}
            >
              <option value="">Choose a day</option>
              {dates.map((date) => (
                <option key={date.value} value={date.value}>
                  {date.label}
                </option>
              ))}
            </select>
            {errors.date && (
              <p className="checkout-field__error" id="date-error">
                {errors.date}
              </p>
            )}
          </div>
        </>
      ) : (
        <ChoiceGroup legend="When will you call?" name="slot" error={errors.slot}>
          {collectionSlots.map((slot) => (
            <Choice key={slot.value} name="slot" value={slot.value} checked={draft.slot === slot.value} label={slot.label} detail={slot.detail} onSelect={() => update({ slot: slot.value })} describedBy={errors.slot ? 'slot-error' : undefined} />
          ))}
        </ChoiceGroup>
      )}

      <TextField name="note" label="A note to travel with the lots" value={draft.note} onChange={(note) => update({ note })} optional multiline wide />
    </div>
  )
}

export function SettlementStep({ draft, update, errors }: StepProps) {
  return (
    <div className="checkout-fields">
      <ChoiceGroup legend="Means of settlement" name="settlement" error={errors.settlement}>
        {settlements.map((option) => (
          <Choice key={option.value} name="settlement" value={option.value} checked={draft.settlement === option.value} label={option.label} detail={option.detail} onSelect={() => update({ settlement: option.value })} describedBy={errors.settlement ? 'settlement-error' : undefined} />
        ))}
      </ChoiceGroup>

      {draft.settlement === 'credit' && (
        <TextField name="bankHouse" label="Bank house" value={draft.bankHouse} error={errors.bankHouse} onChange={(bankHouse) => update({ bankHouse })} wide />
      )}

      <div className={`checkout-terms${errors.terms ? ' has-error' : ''}`}>
        <label>
          <input
            id="terms"
            type="checkbox"
            checked={draft.terms}
            aria-invalid={errors.terms ? true : undefined}
            aria-describedby={errors.terms ? 'terms-error' : undefined}
            onChange={(event) => update({ terms: event.target.checked })}
          />
          <span className="checkout-terms__box" aria-hidden="true" />
          <span>I accept the house’s terms of keeping, and will record any change of keeper with the register.</span>
        </label>
        {errors.terms && (
          <p className="checkout-field__error" id="terms-error">
            {errors.terms}
          </p>
        )}
      </div>
    </div>
  )
}
