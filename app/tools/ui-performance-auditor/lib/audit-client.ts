import type { PageSpeedApiResponse } from './audit-types'

export async function runAudit(url: string): Promise<PageSpeedApiResponse> {
  const response = await fetch('/api/audit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  })

  if (!response.ok) {
    const error = (await response.json()) as { error?: string; message?: string }
    throw new Error(error.error ?? error.message ?? 'The audit could not be completed.')
  }

  return response.json() as Promise<PageSpeedApiResponse>
}