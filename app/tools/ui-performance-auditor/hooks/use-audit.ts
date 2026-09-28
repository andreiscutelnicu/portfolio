'use client'

import { useState } from 'react'
import { runAudit } from '../lib/audit-client'
import { normalizePageSpeedResponse } from '../lib/normalize-pagespeed'
import type { AuditResult } from '../lib/audit-types'

export function useAudit() {
  const [result, setResult] = useState<AuditResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const audit = async (url: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await runAudit(url)
      setResult(normalizePageSpeedResponse(response))
    } catch (auditError) {
      setError(auditError instanceof Error ? auditError.message : 'The audit failed.')
    } finally {
      setIsLoading(false)
    }
  }

  return { result, isLoading, error, audit }
}