import type {
  AccessibilityViolation,
  AuditResult,
  AuditStatus,
  PageSpeedApiResponse,
  PageSpeedAudit,
} from './audit-types'

type MetricKey = keyof AuditResult['vitals']

const metricDefinitions: Record<MetricKey, { label: string; unit: string; auditIds: string[] }> = {
  cls: {
    label: 'Cumulative Layout Shift',
    unit: '',
    auditIds: ['cumulative-layout-shift'],
  },
  inp: {
    label: 'Interaction to Next Paint',
    unit: 'ms',
    auditIds: ['interaction-to-next-paint', 'experimental-interaction-to-next-paint'],
  },
  lcp: {
    label: 'Largest Contentful Paint',
    unit: 'ms',
    auditIds: ['largest-contentful-paint'],
  },
  fcp: {
    label: 'First Contentful Paint',
    unit: 'ms',
    auditIds: ['first-contentful-paint'],
  },
  tbt: {
    label: 'Total Blocking Time',
    unit: 'ms',
    auditIds: ['total-blocking-time'],
  },
  speedIndex: {
    label: 'Speed Index',
    unit: 'ms',
    auditIds: ['speed-index'],
  },
}

function normalizeScore(score: number | null | undefined) {
  if (typeof score !== 'number' || !Number.isFinite(score)) return null
  return Math.round(Math.min(1, Math.max(0, score)) * 100)
}

function metricStatus(value: number | null, goodLimit: number, poorLimit: number): AuditStatus {
  if (value === null) return 'unknown'
  if (value > poorLimit) return 'poor'
  if (value > goodLimit) return 'needs-improvement'
  return 'good'
}

function getMetricAudit(audits: Record<string, PageSpeedAudit>, ids: string[]) {
  return ids.map((id) => audits[id]).find(Boolean)
}

function getMetricValue(audit: PageSpeedAudit | undefined) {
  return typeof audit?.numericValue === 'number' && Number.isFinite(audit.numericValue)
    ? audit.numericValue
    : null
}

function getVital(
  audits: Record<string, PageSpeedAudit>,
  key: MetricKey,
  goodLimit: number,
  poorLimit: number,
) {
  const definition = metricDefinitions[key]
  const value = getMetricValue(getMetricAudit(audits, definition.auditIds))

  return {
    label: definition.label,
    value,
    unit: definition.unit,
    status: metricStatus(value, goodLimit, poorLimit),
  }
}

function getAccessibilityImpact(audit: PageSpeedAudit) {
  return audit.impact ?? audit.details?.items?.find((item) => item.impact)?.impact ?? null
}

function getAccessibilityViolations(
  audits: Record<string, PageSpeedAudit>,
  auditRefs: Array<{ id: string }> | undefined,
): AccessibilityViolation[] {
  if (!auditRefs) return []

  return auditRefs
    .map(({ id }) => audits[id])
    .filter((audit): audit is PageSpeedAudit => Boolean(audit))
    .filter((audit) => audit.score !== undefined && audit.score !== null && audit.score < 1)
    .map((audit) => ({
      id: audit.id,
      title: audit.title ?? null,
      description: audit.description ?? null,
      score: normalizeScore(audit.score),
      displayValue: audit.displayValue ?? null,
      help: audit.help ?? null,
      helpUrl: audit.helpUrl ?? null,
      impact: getAccessibilityImpact(audit),
    }))
}

function createRecommendations(result: Omit<AuditResult, 'recommendations'>) {
  const recommendations = []

  if (result.vitals.cls.status === 'poor') {
    recommendations.push({
      title: 'Reduce layout shifts',
      description: 'Reserve space for images, embeds, and late-loading content to improve CLS.',
      impact: 'high' as const,
    })
  }

  if (result.vitals.inp.status === 'poor') {
    recommendations.push({
      title: 'Improve interaction responsiveness',
      description: 'Break up long tasks and reduce the work performed during user interactions.',
      impact: 'high' as const,
    })
  }

  if (result.vitals.lcp.status === 'poor') {
    recommendations.push({
      title: 'Improve Largest Contentful Paint',
      description: 'Prioritize the main content and reduce the time needed to load its critical resources.',
      impact: 'high' as const,
    })
  }

  if (result.accessibility.violations.length > 0) {
    recommendations.push({
      title: 'Resolve accessibility failures',
      description: `Address ${result.accessibility.violations.length} failed accessibility audit${result.accessibility.violations.length === 1 ? '' : 's'}.`,
      impact: 'high' as const,
    })
  }

  return recommendations
}

export function normalizePageSpeedResponse(response: PageSpeedApiResponse): AuditResult {
  const lighthouse = response.data.lighthouseResult
  const audits = lighthouse?.audits ?? {}
  const performanceScore = normalizeScore(lighthouse?.categories?.performance?.score)
  const accessibilityScore = normalizeScore(lighthouse?.categories?.accessibility?.score)
  const vitals = {
    cls: getVital(audits, 'cls', 0.1, 0.25),
    inp: getVital(audits, 'inp', 200, 500),
    lcp: getVital(audits, 'lcp', 2500, 4000),
    fcp: getVital(audits, 'fcp', 1800, 3000),
    tbt: getVital(audits, 'tbt', 200, 600),
    speedIndex: getVital(audits, 'speedIndex', 3400, 5800),
  }
  const resultWithoutRecommendations = {
    url: response.url,
    strategy: response.strategy,
    fetchedAt: response.fetchedAt,
    score: performanceScore,
    vitals,
    performance: {
      score: performanceScore,
      summary: performanceScore === null ? null : `Performance score: ${performanceScore}/100.`,
    },
    accessibility: {
      score: accessibilityScore,
      violations: getAccessibilityViolations(
        audits,
        lighthouse?.categories?.accessibility?.auditRefs,
      ),
    },
    motion: {
      status: 'unknown' as const,
      score: null,
      reducedMotionSupport: null,
      animatedElements: null,
    },
  }

  return {
    ...resultWithoutRecommendations,
    recommendations: createRecommendations(resultWithoutRecommendations),
  }
}