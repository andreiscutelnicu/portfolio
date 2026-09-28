'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { Vital } from '../lib/audit-types'

const explanations: Record<string, string> = {
  'Cumulative Layout Shift': 'Visual stability while the page loads.',
  'Interaction to Next Paint': 'How quickly the page responds to input.',
  'Largest Contentful Paint': 'When the main content becomes visible.',
  'First Contentful Paint': 'When the first visible content appears.',
  'Total Blocking Time': 'Time the main thread is blocked.',
  'Speed Index': 'How quickly visible content fills the screen.',
}

function formatValue(vital: Vital) {
  if (vital.value === null) return '—'
  return `${vital.value}${vital.unit}`
}

export function VitalCard({ vital }: { vital: Vital }) {
  const shouldReduceMotion = useReducedMotion()
  const statusLabel = vital.status === 'needs-improvement' ? 'Needs Improvement' : vital.status[0].toUpperCase() + vital.status.slice(1)

  return (
    <motion.article
      className={`audit-vital-card audit-vital-card--${vital.status}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: shouldReduceMotion ? 0 : 0.05 }}
    >
      <div className="audit-vital-card__topline">
        <span className="audit-vital-card__name">{vital.label}</span>
        <span className={`audit-status audit-status--${vital.status}`}>
          <span aria-hidden="true" className="audit-status__dot" />
          {statusLabel}
        </span>
      </div>
      <strong className="audit-vital-card__value">{formatValue(vital)}</strong>
      <p>{explanations[vital.label] ?? 'A measured signal from the page audit.'}</p>
    </motion.article>
  )
}