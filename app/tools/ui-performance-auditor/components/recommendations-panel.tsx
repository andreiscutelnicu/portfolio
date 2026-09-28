import type { Recommendation } from '../lib/audit-types'
import { RecommendationCard } from './recommendation-card'

export function RecommendationsPanel({ recommendations }: { recommendations: Recommendation[] }) {
  return <section><h2>Recommendations</h2>{recommendations.map((recommendation) => <RecommendationCard key={recommendation.title} recommendation={recommendation} />)}</section>
}