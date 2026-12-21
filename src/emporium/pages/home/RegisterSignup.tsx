import { useId, useRef, useState, type FormEvent } from 'react'
import Button from '../../components/Button.tsx'

type Status = 'idle' | 'invalid' | 'joined'

function RegisterSignup() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [email, setEmail] = useState('')
  const inputId = useId()
  const errorId = useId()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = inputRef.current
    if (!input || !input.checkValidity() || !input.value.trim()) {
      setStatus('invalid')
      input?.focus()
      return
    }
    setEmail(input.value.trim())
    setStatus('joined')
  }

  return (
    <section className="home-register emporium-container" aria-labelledby="home-register-title">
      <div className="home-register__copy" data-reveal="rise">
        <p className="emporium-label">The register</p>
        <h2 className="home-register__title" id="home-register-title">
          Hear of new lots before they are shown.
        </h2>
        <p className="home-register__text">
          Keepers on the register receive one letter each season. It lists what has arrived, what has been placed, and
          nothing else.
        </p>
      </div>

      <div className="home-register__action" data-reveal="rise">
        {status === 'joined' ? (
          <p className="home-register__done" role="status">
            <span className="emporium-label">Entered</span>
            {email} is now on the register. Watch for our letter.
          </p>
        ) : (
          <form className="home-register__form" noValidate onSubmit={handleSubmit}>
            <label className="home-register__label" htmlFor={inputId}>
              Email address
            </label>
            <div className="home-register__row">
              <input
                ref={inputRef}
                id={inputId}
                className="home-register__input"
                type="email"
                name="email"
                autoComplete="email"
                required
                aria-invalid={status === 'invalid' || undefined}
                aria-describedby={status === 'invalid' ? errorId : undefined}
                onInput={() => status === 'invalid' && setStatus('idle')}
              />
              <Button type="submit">
                Join the register
              </Button>
            </div>
            {status === 'invalid' && (
              <p className="home-register__error" id={errorId}>
                Enter an email address, like name@example.com.
              </p>
            )}
            <p className="home-register__note">A fictional house. Nothing is sent anywhere.</p>
          </form>
        )}
      </div>
    </section>
  )
}

export default RegisterSignup
