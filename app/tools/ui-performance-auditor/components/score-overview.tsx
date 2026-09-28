import type { AuditResult } from '../lib/audit-types'
import { ScoreCard } from './score-card'

export function ScoreOverview({ result }: { result: AuditResult }) {
  return (
    <section className="audit-score-overview" aria-labelledby="audit-score-heading">
      <div className="audit-section-heading">
        <span className="audit-section-kicker">01 / Snapshot</span>
        <h2 id="audit-score-heading">Your experience, at a glance</h2>
        <p>Two signals that shape how quickly and comfortably people can use your site.</p>
      </div>
      <div className="audit-score-grid">
        <ScoreCard
          label="Performance"
          score={result.performance.score}
          description="How quickly the page responds and renders its most important content."
        />
        <ScoreCard
          label="Accessibility"
          score={result.accessibility.score}
          description="How well the experience supports people with different abilities and devices."
        />
      </div>
    </section>
  )
}