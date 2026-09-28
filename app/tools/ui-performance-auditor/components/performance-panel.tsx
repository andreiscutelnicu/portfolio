import { ScoreCard } from './score-card'

export function PerformancePanel({ performance }: { performance: { score: number; summary: string } }) {
  return <section><h2>Performance</h2><ScoreCard label="Performance" score={performance.score} /><p>{performance.summary}</p></section>
}