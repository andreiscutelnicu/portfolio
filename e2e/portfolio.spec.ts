import { expect, test } from '@playwright/test'

test('client work opens and closes from the keyboard', async ({ page }) => {
  await page.goto('/')
  const toggle = page.getByRole('button', { name: /^THG\s*, view 2 sites$/ })
  await toggle.focus()
  await page.keyboard.press('Enter')

  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('link', { name: /^Visit site\s*: King Street Townhouse$/ })).toBeVisible()
  await expect(page).toHaveURL(/#thg$/)

  await page.keyboard.press('Escape')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toBeFocused()
})
