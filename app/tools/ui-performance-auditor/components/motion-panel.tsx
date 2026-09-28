import type { AuditResult } from '../lib/audit-types'
import { ScoreCard } from './score-card'
import { MotionIndicator } from './motion-indicator'

export function MotionPanel({ motion }: { motion: AuditResult['motion'] }) {
  return <section><h2>Motion</h2><ScoreCard label="Motion" score={motion.score} /><MotionIndicator motion={motion} /></section>
}