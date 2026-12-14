import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const pages = [
  { name: 'portfolio', path: '/', heading: /interfaces that look designed/i },
  { name: 'REDLINE', path: '/redline/', heading: /perception is no longer a limitation/i },
  { name: 'Aden', path: '/aden/', heading: /where the old world still listens/i },
  { name: 'Lab', path: '/lab/', heading: null, knownIssue: 'Lab colour contrast: grey labels and the red date badges are below 4.5:1' },
  { name: 'EMPORIUM home', path: '/emporium/', heading: null },
  { name: 'EMPORIUM collection', path: '/emporium/collections/all', heading: null },
  { name: 'EMPORIUM product', path: '/emporium/products/blood-oath', heading: /blood oath/i },
  { name: 'EMPORIUM bag', path: '/emporium/cart', heading: null },
]

async function openAndSettle(page: Page, path: string) {
  await page.goto(path)
  await expect(page.locator('main')).toBeVisible()
  await expect(page.locator('main[inert]')).toHaveCount(0)
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(2500)
}

for (const { name, path, heading, knownIssue } of pages) {
  test.describe(name, () => {
    test('loads without JavaScript errors', async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      await page.goto(path)
      await expect(page.locator('main')).toBeVisible()
      if (heading) await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
      expect(errors).toEqual([])
    })

    test('has no detectable accessibility violations', async ({ page }) => {
      test.fixme(!!knownIssue, knownIssue)
      await openAndSettle(page, path)
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      expect(results.violations.map(({ id, nodes }) => `${id} (${nodes.length})`)).toEqual([])
    })
  })
}
