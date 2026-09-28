export function AuditError({ onRetry }: { onRetry: () => void }) {
  return <main><p>We could not load the auditor.</p><button type="button" onClick={onRetry}>Try again</button></main>
}