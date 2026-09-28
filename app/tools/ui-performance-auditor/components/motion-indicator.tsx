import { getMotionLabel } from '../lib/motion-analysis'
import type { AuditResult } from '../lib/audit-types'

export function MotionIndicator({ motion }: { motion: AuditResult['motion'] }) {
  return <p>{getMotionLabel(motion.reducedMotionSupport, motion.animatedElements)} · {motion.animatedElements} animated elements</p>
}