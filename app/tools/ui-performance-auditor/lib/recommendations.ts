import type { AuditResult, Recommendation } from './audit-types'

export function getRecommendations(result: AuditResult): Recommendation[] {
  return result.recommendations
}