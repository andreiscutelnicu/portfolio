import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'

const PAGE_SPEED_URL =
  'https://www.googleapis.com/pagespeedonline/v5/runPagespeed'
const REQUEST_TIMEOUT_MS = 60_000
const strategies = ['mobile', 'desktop'] as const

type AuditRequest = {
  url?: unknown
  strategy?: unknown
}

type Strategy = (typeof strategies)[number]

function isPrivateIpv4(address: string) {
  const octets = address.split('.').map(Number)
  const [first, second] = octets

  return (
    first === 0 ||
    first === 10 ||
    first === 127 ||
    (first === 100 && second >= 64 && second <= 127) ||
    (first === 169 && second === 254) ||
    (first === 172 && second >= 16 && second <= 31) ||
    (first === 192 && second === 0) ||
    (first === 192 && second === 168) ||
    (first === 198 && (second === 18 || second === 19)) ||
    first >= 224
  )
}

function isPrivateIpv6(address: string) {
  const normalized = address.toLowerCase()

  return (
    normalized === '::1' ||
    normalized === '::' ||
    normalized.startsWith('fc') ||
    normalized.startsWith('fd') ||
    normalized.startsWith('fe8') ||
    normalized.startsWith('fe9') ||
    normalized.startsWith('fea') ||
    normalized.startsWith('feb') ||
    normalized.startsWith('::ffff:')
  )
}

function isBlockedAddress(address: string) {
  const addressType = isIP(address)

  if (addressType === 4) return isPrivateIpv4(address)
  if (addressType === 6) return isPrivateIpv6(address)
  return true
}

async function isBlockedHostname(hostname: string) {
  const normalizedHostname = hostname.toLowerCase().replace(/\.$/, '')

  if (
    normalizedHostname === 'localhost' ||
    normalizedHostname.endsWith('.localhost') ||
    normalizedHostname.endsWith('.local')
  ) {
    return true
  }

  if (isIP(normalizedHostname)) return isBlockedAddress(normalizedHostname)

  try {
    const addresses = await lookup(normalizedHostname, {
      all: true,
      verbatim: true,
    })
    return addresses.length === 0 || addresses.some(({ address }) => isBlockedAddress(address))
  } catch {
    return true
  }
}

function jsonError(message: string, status: number) {
  return Response.json({ ok: false, error: message }, { status })
}

export async function POST(request: Request) {
  let body: AuditRequest

  try {
    body = (await request.json()) as AuditRequest
  } catch {
    return jsonError('Request body must be valid JSON.', 400)
  }

  if (typeof body.url !== 'string' || !body.url.trim()) {
    return jsonError('A URL is required.', 400)
  }

  const strategy = body.strategy ?? 'desktop'
  if (
    typeof strategy !== 'string' ||
    !strategies.includes(strategy as Strategy)
  ) {
    return jsonError('Strategy must be "mobile" or "desktop".', 400)
  }

  let targetUrl: URL
  try {
    targetUrl = new URL(body.url)
  } catch {
    return jsonError('Enter a valid URL.', 400)
  }

  if (targetUrl.protocol !== 'http:' && targetUrl.protocol !== 'https:') {
    return jsonError('URL must use http or https.', 400)
  }

  if (targetUrl.username || targetUrl.password) {
    return jsonError('URLs with credentials are not supported.', 400)
  }

  if (await isBlockedHostname(targetUrl.hostname)) {
    return jsonError('Local and private network URLs are not allowed.', 400)
  }

  const apiKey = process.env.GOOGLE_PAGESPEED_API_KEY
  if (!apiKey) {
    return jsonError('PageSpeed Insights is not configured.', 500)
  }

  const pageSpeedUrl = new URL(PAGE_SPEED_URL)
  pageSpeedUrl.searchParams.set('url', targetUrl.toString())
  pageSpeedUrl.searchParams.set('strategy', strategy)
  pageSpeedUrl.searchParams.append('category', 'performance')
  pageSpeedUrl.searchParams.append('category', 'accessibility')
  pageSpeedUrl.searchParams.set('key', apiKey)

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(pageSpeedUrl, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    })

    if (!response.ok) {
      return jsonError('PageSpeed Insights could not audit that URL.', 502)
    }

    const data: unknown = await response.json()
    return Response.json({
      ok: true,
      url: targetUrl.toString(),
      strategy,
      fetchedAt: new Date().toISOString(),
      data,
    })
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return jsonError('The PageSpeed request timed out.', 504)
    }

    return jsonError('Unable to reach PageSpeed Insights.', 502)
  } finally {
    clearTimeout(timeout)
  }
}