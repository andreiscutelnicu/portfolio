import type { AuditResult } from '../lib/audit-types'
import { ScoreCard } from './score-card'
import { AccessibilityViolations } from './accessibility-violations'

export function AccessibilityPanel({ accessibility }: { accessibility: AuditResult['accessibility'] }) {
  const violationCount = accessibility.violations.length
  const summary =
    violationCount === 0
      ? 'The audited accessibility checks did not report any failed audits.'
      : `${violationCount} failed ${violationCount === 1 ? 'audit needs' : 'audits need'} attention before the experience is ready for everyone.`

  return (
    <section className="audit-accessibility" aria-labelledby="audit-accessibility-heading">
      <div className="audit-section-heading">
        <span className="audit-section-kicker">03 / Inclusive by default</span>
        <h2 id="audit-accessibility-heading">Accessibility signals</h2>
        <p>{summary}</p>
      </div>
      <div className="audit-accessibility__summary">
        <ScoreCard
          label="Accessibility"
          score={accessibility.score}
          description="Lighthouse's assessment of the page's accessibility audits."
        />
        <div className="audit-accessibility__count" aria-label={`${violationCount} accessibility violations`}>
          <span className="audit-eyebrow">Failed audits</span>
          <strong>{violationCount}</strong>
          <span>{violationCount === 1 ? 'violation found' : 'violations found'}</span>
        </div>
      </div>
      <AccessibilityViolations violations={accessibility.violations} />
    </section>
  )
}