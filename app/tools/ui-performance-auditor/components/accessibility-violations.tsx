import type { AccessibilityViolation } from '../lib/audit-types'
import { AccessibilityViolationCard } from './accessibility-violation-card'

export function AccessibilityViolations({ violations }: { violations: AccessibilityViolation[] }) {
  if (violations.length === 0) {
    return (
      <div className="audit-accessibility__empty" role="status">
        <span className="audit-accessibility__empty-mark" aria-hidden="true">✓</span>
        <div>
          <h3>No accessibility violations detected</h3>
          <p>The checks available for this audit passed without reported failures.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="audit-accessibility__violations" aria-labelledby="audit-violations-heading">
      <div className="audit-accessibility__list-heading">
        <h3 id="audit-violations-heading">Failed audits</h3>
        <span>{violations.length} {violations.length === 1 ? 'result' : 'results'}</span>
      </div>
      <div className="audit-accessibility__list">
        {violations.map((violation) => (
          <AccessibilityViolationCard key={violation.id} violation={violation} />
        ))}
      </div>
    </div>
  )
}