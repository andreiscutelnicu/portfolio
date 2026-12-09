import type { ReactNode, RefObject } from 'react'
import type { CheckoutErrors } from './checkoutState.ts'

interface TextFieldProps {
  name: string
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
  type?: string
  autoComplete?: string
  optional?: boolean
  multiline?: boolean
  wide?: boolean
}

export function TextField({ name, label, value, error, onChange, type = 'text', autoComplete, optional, multiline, wide }: TextFieldProps) {
  const errorId = `${name}-error`
  const shared = {
    id: name,
    name,
    value,
    autoComplete,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className={`checkout-field${wide ? ' checkout-field--wide' : ''}${error ? ' has-error' : ''}`}>
      <label htmlFor={name}>
        {label}
        {optional && <span className="checkout-field__optional"> (optional)</span>}
      </label>
      {multiline ? (
        <textarea {...shared} rows={3} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input {...shared} type={type} onChange={(event) => onChange(event.target.value)} />
      )}
      {error && (
        <p className="checkout-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  )
}

interface ChoiceProps {
  name: string
  value: string
  checked: boolean
  label: string
  detail: string
  onSelect: () => void
  describedBy?: string
}

export function Choice({ name, value, checked, label, detail, onSelect, describedBy }: ChoiceProps) {
  return (
    <label className={`checkout-choice${checked ? ' is-checked' : ''}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onSelect} aria-describedby={describedBy} />
      <span className="checkout-choice__mark" aria-hidden="true" />
      <span className="checkout-choice__text">
        <span className="checkout-choice__label">{label}</span>
        <span className="checkout-choice__detail">{detail}</span>
      </span>
    </label>
  )
}

interface FieldsetProps {
  legend: string
  error?: string
  name: string
  children: ReactNode
}

export function ChoiceGroup({ legend, error, name, children }: FieldsetProps) {
  return (
    <fieldset className={`checkout-group${error ? ' has-error' : ''}`} id={name} tabIndex={-1}>
      <legend>{legend}</legend>
      {error && (
        <p className="checkout-field__error" id={`${name}-error`}>
          {error}
        </p>
      )}
      <div className="checkout-group__choices">{children}</div>
    </fieldset>
  )
}

export function ErrorSummary({ errors, summaryRef }: { errors: CheckoutErrors; summaryRef: RefObject<HTMLDivElement | null> }) {
  const entries = Object.entries(errors).filter(([, message]) => message)
  if (entries.length === 0) return null

  return (
    <div className="checkout-errors" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="checkout-errors-title">
      <p className="checkout-errors__title" id="checkout-errors-title">
        {entries.length === 1 ? 'One detail needs attention' : `${entries.length} details need attention`}
      </p>
      <ul>
        {entries.map(([field, message]) => (
          <li key={field}>
            <a
              href={`#${field}`}
              onClick={(event) => {
                event.preventDefault()
                document.getElementById(field)?.focus()
              }}
            >
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
