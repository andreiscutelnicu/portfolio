export type AuditStatus = 'good' | 'needs-improvement' | 'poor' | 'unknown'
export type RecommendationImpact = 'high' | 'medium' | 'low'
export type MotionStatus = 'unknown'

export interface Vital {
  label: string
  value: number | null
  unit: string
  status: AuditStatus
}

export interface AccessibilityViolation {
  id: string
  title: string | null
  description: string | null
  score: number | null
  displayValue: string | null
  help: string | null
  helpUrl: string | null
  impact: string | null
}

export interface AuditResult {
  url: string
  strategy: 'mobile' | 'desktop'
  fetchedAt: string
  score: number | null
  vitals: {
    cls: Vital
    inp: Vital
    lcp: Vital
    fcp: Vital
    tbt: Vital
    speedIndex: Vital
  }
  performance: { score: number | null; summary: string | null }
  accessibility: {
    score: number | null
    violations: AccessibilityViolation[]
  }
  motion: {
    status: MotionStatus
    score: null
    reducedMotionSupport: null
    animatedElements: null
  }
  recommendations: Recommendation[]
}

export interface Recommendation {
  title: string
  description: string
  impact: RecommendationImpact
}

export interface PageSpeedAudit {
  id: string
  title?: string
  description?: string
  score?: number | null
  displayValue?: string
  numericValue?: number
  scoreDisplayMode?: string
  help?: string
  helpUrl?: string
  impact?: string
  details?: {
    items?: Array<{ impact?: string }>
  }
}

export interface PageSpeedCategory {
  score?: number | null
  auditRefs?: Array<{ id: string }>
}

export interface PageSpeedLighthouseResult {
  categories?: {
    performance?: PageSpeedCategory
    accessibility?: PageSpeedCategory
  }
  audits?: Record<string, PageSpeedAudit>
}

export interface PageSpeedResponse {
  lighthouseResult?: PageSpeedLighthouseResult
}

export interface PageSpeedApiResponse {
  ok: true
  url: string
  strategy: 'mobile' | 'desktop'
  fetchedAt: string
  data: PageSpeedResponse
}