'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useId, useState } from 'react'
import type { AccessibilityViolation } from '../lib/audit-types'

function formatImpact(impact: string | null) {
  if (!impact) return 'Impact unknown'
  return impact.charAt(0).toUpperCase() + impact.slice(1)
}

export function AccessibilityViolationCard({ violation }: { violation: AccessibilityViolation }) {
  const [isOpen, setIsOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const contentId = useId()
  const title = violation.title || violation.id || 'Accessibility audit'
  const impact = formatImpact(violation.impact)

  return (
    <article className={`audit-violation audit-violation--${violation.impact ?? 'unknown'}`}>
      <button
        className="audit-violation__toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="audit-violation__toggle-copy">
          <span className="audit-violation__title">{title}</span>
          <span className="audit-violation__impact">
            <span className="audit-status__dot" aria-hidden="true" />
            {impact}
          </span>
        </span>
        <span className="audit-violation__chevron" aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={contentId}
            className="audit-violation__details"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {violation.description && <p>{violation.description}</p>}
            <dl className="audit-violation__metadata">
              {violation.displayValue && <div><dt>Measured</dt><dd>{violation.displayValue}</dd></div>}
              {violation.score !== null && <div><dt>Audit score</dt><dd>{violation.score}/100</dd></div>}
              {violation.help && <div><dt>Guidance</dt><dd>{violation.help}</dd></div>}
            </dl>
            {violation.helpUrl && (
              <a href={violation.helpUrl} target="_blank" rel="noopener noreferrer">
                Read Lighthouse / WCAG guidance <span aria-hidden="true">↗</span>
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}