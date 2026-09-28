'use client'

import { AuditDashboard } from './audit-dashboard'
import { AuditForm } from './audit-form'
import { useAudit } from '../hooks/use-audit'

export function AuditorShell() {
  const auditState = useAudit()

  return (
    <main>
      <header>
        <p>Micro tool / UI performance</p>
        <h1>Find the friction before your users do.</h1>
        <p>Run a focused audit across speed, accessibility, and motion.</p>
      </header>
      <AuditForm isLoading={auditState.isLoading} onSubmit={auditState.audit} />
      {auditState.error && <p role="alert">{auditState.error}</p>}
      {auditState.result && <AuditDashboard result={auditState.result} />}
    </main>
  )
}