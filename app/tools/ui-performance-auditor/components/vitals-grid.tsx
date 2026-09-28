import type { AuditResult } from '../lib/audit-types'
import { VitalCard } from './vital-card'

export function VitalsGrid({ vitals }: { vitals: AuditResult['vitals'] }) {
  const orderedVitals = [
    ['cls', vitals.cls],
    ['inp', vitals.inp],
    ['lcp', vitals.lcp],
    ['fcp', vitals.fcp],
    ['tbt', vitals.tbt],
    ['speed-index', vitals.speedIndex],
  ] as const

  return (
    <section className="audit-vitals" aria-labelledby="audit-vitals-heading">
      <div className="audit-section-heading audit-section-heading--compact">
        <span className="audit-section-kicker">02 / Core Web Vitals</span>
        <h2 id="audit-vitals-heading">The details behind the score</h2>
      </div>
      <div className="audit-vitals-grid">
        {orderedVitals.map(([key, vital]) => <VitalCard key={key} vital={vital} />)}
      </div>
    </section>
  )
}