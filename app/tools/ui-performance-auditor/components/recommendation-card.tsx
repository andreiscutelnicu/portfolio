import type { Recommendation } from '../lib/audit-types'

export function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  return <article><span>{recommendation.impact} impact</span><h3>{recommendation.title}</h3><p>{recommendation.description}</p></article>
}