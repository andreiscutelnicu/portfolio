'use client'

import { motion, useReducedMotion } from 'framer-motion'

type ScoreCardProps = {
  label: string
  score: number | null
  description: string
}

function getScoreStatus(score: number | null) {
  if (score === null) return { label: 'Unknown', tone: 'unknown' }
  if (score >= 90) return { label: 'Good', tone: 'good' }
  if (score >= 50) return { label: 'Needs Improvement', tone: 'needs-improvement' }
  return { label: 'Poor', tone: 'poor' }
}

export function ScoreCard({ label, score, description }: ScoreCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const status = getScoreStatus(score)

  return (
    <motion.article
      className={`audit-score-card audit-score-card--${status.tone}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="audit-score-card__heading">
        <span className="audit-eyebrow">{label}</span>
        <span className={`audit-status audit-status--${status.tone}`}>
          <span aria-hidden="true" className="audit-status__dot" />
          {status.label}
        </span>
      </div>
      <strong className="audit-score-card__value">
        {score === null ? '—' : score}
        <span className="audit-score-card__out-of">/100</span>
      </strong>
      <p className="audit-score-card__description">{description}</p>
    </motion.article>
  )
}