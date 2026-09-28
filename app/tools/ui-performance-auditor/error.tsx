'use client'

import { AuditError } from './components/audit-error'

export default function Error({ reset }: { reset: () => void }) {
  return <AuditError onRetry={reset} />
}