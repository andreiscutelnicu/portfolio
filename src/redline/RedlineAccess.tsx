import { useState, type FormEvent } from 'react'
import { useInView } from '../useInView.ts'
import DecodeText from './DecodeText.tsx'

const SPECIFICATIONS = [
  ['DIAMETER', '238 MM'],
  ['MASS', '4.6 KG'],
  ['HOUSING', 'MACHINED TITANIUM-CERAMIC'],
  ['SENSING', 'OPTICAL · LIDAR · ACOUSTIC · THERMAL'],
  ['POWER', 'SOLID-STATE CELL · 96 H'],
  ['OPERATING', '−40 TO +85 °C'],
  ['INGRESS', 'IP69K'],
  ['STATUS', 'PROTOTYPE · 004 / 012'],
] as const

/** A stable, official-looking reference derived from the submitted address. */
function referenceFor(email: string) {
  let hash = 2166136261
  for (const character of email.toLowerCase()) {
    hash = Math.imul(hash ^ character.charCodeAt(0), 16777619)
  }
  const code = (hash >>> 0).toString(16).toUpperCase().padStart(8, '0')
  return `R01-${code.slice(0, 4)}-${code.slice(4)}`
}

function RedlineAccess() {
  const { ref, inView } = useInView<HTMLElement>(0.2)
  const [reference, setReference] = useState<string | null>(null)

  function requestAccess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    if (typeof email === 'string') setReference(referenceFor(email))
  }

  return (
    <section
      className={`redline-access${inView ? ' is-visible' : ''}`}
      id="early-access"
      aria-labelledby="redline-access-title"
      ref={ref}
    >
      <div className="redline-access__intro">
        <p className="redline-eyebrow">
          <span>06</span> EARLY ACCESS
        </p>
        <h2 className="redline-access__title" id="redline-access-title">
          <span className="redline-reveal-line"><span>Twelve units.</span></span>
          <span className="redline-reveal-line"><span>By invitation.</span></span>
        </h2>
        <p className="redline-access__copy">
          R-01 enters a closed field programme in 2027. Twelve prototype units
          will be placed with research partners, each delivered by hand in a
          sealed transit case.
        </p>

        {reference ? (
          <div className="redline-access__confirmation" role="status">
            <p>REQUEST LOGGED</p>
            <p className="redline-access__reference">
              <DecodeText text={reference} duration={900} />
            </p>
            <p>We will contact you if a unit becomes available. Keep this reference.</p>
          </div>
        ) : (
          <form className="redline-access__form" onSubmit={requestAccess}>
            <label htmlFor="redline-email">CONTACT CHANNEL</label>
            <div className="redline-access__field">
              <input
                id="redline-email"
                name="email"
                type="email"
                placeholder="name@institution.org"
                autoComplete="email"
                required
              />
              <button className="redline-button" type="submit">
                <span>Request access</span>
                <span className="redline-button__arrow" aria-hidden="true">→</span>
              </button>
            </div>
            <p className="redline-access__note">Requests are reviewed by hand. No marketing, ever.</p>
          </form>
        )}
      </div>

      <div className="redline-access__unit">
        <figure className="redline-access__case">
          <img
            src="/redline/transit-case.webp"
            alt="The R-01 transit case: a long, armoured black container with red latches."
            width="939"
            height="638"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>TRANSIT CASE</span> SEALED · TAMPER-EVIDENT · 11.2 KG
          </figcaption>
        </figure>

        <dl className="redline-specs">
          {SPECIFICATIONS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default RedlineAccess
