import { mkdir } from 'node:fs/promises'
import { chromium, webkit, type BrowserContextOptions } from '@playwright/test'

const viewports: Record<string, BrowserContextOptions> = {
  desktop: { viewport: { width: 1440, height: 900 } },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  'short-phone': { viewport: { width: 375, height: 600 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
}

const args = process.argv.slice(2)
const flag = (name: string) => args.includes(`--${name}`)
const option = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1]

const paths = args.filter((a) => !a.startsWith('--'))
const base = option('base') ?? 'http://localhost:5173'
const only = option('only')?.split(',')
const settleMs = Number(option('wait') ?? 1200)
const engine = flag('webkit') ? webkit : chromium
const outDir = 'shots'

if (paths.length === 0) {
  console.log(`Usage: npm run shoot -- <path...> [--full] [--webkit] [--motion] [--only=desktop,phone,short-phone] [--wait=ms] [--base=url]
  e.g. npm run shoot -- /redline /sketches/hero.html --full`)
  process.exit(1)
}

try {
  await fetch(base)
} catch {
  console.error(`Nothing is running at ${base}. Start \`npm run dev\` (or pass --base=<url>).`)
  process.exit(1)
}

await mkdir(outDir, { recursive: true })
const browser = await engine.launch()
const engineTag = flag('webkit') ? '-webkit' : ''

for (const path of paths) {
  const slug = path.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '').replace(/[^a-z0-9]+/gi, '-') || 'home'

  for (const [name, options] of Object.entries(viewports)) {
    if (only && !only.includes(name)) continue

    const context = await browser.newContext({
      ...options,
      reducedMotion: flag('motion') ? 'no-preference' : 'reduce',
    })
    const page = await context.newPage()
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto(new URL(path, base).href, { waitUntil: 'networkidle' })
    await page.evaluate('document.fonts.ready')
    await page.waitForTimeout(settleMs)

    const file = `${outDir}/${slug}-${name}${engineTag}.png`
    await page.screenshot({ path: file, fullPage: flag('full') })
    console.log(file + (errors.length ? `  (page errors: ${errors.join(' | ')})` : ''))
    await context.close()
  }
}

await browser.close()
